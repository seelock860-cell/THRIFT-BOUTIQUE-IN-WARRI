import { useMemo, useState } from 'react';
import {
  Building2,
  Check,
  Copy,
  CreditCard,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/boutiqueData';
import type { CartItem } from '../types/boutique';
import {
  buildOrderSummaryText,
  buildWhatsAppLink,
  formatNaira,
} from '../utils/whatsapp';

type PaymentMethod = 'paystack' | 'bank_transfer' | 'whatsapp';

interface PaystackWindow extends Window {
  PaystackPop?: {
    setup: (options: {
      key: string;
      email: string;
      amount: number;
      currency: string;
      ref: string;
      metadata?: Record<string, unknown>;
      callback: (response: { reference: string }) => void;
      onClose: () => void;
    }) => { openIframe: () => void };
  };
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onUpdateQuotedPrice: (cartKey: string, price: number | null) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

const PAYSTACK_PUBLIC_KEY = (import.meta.env.VITE_PAYSTACK_PUBLIC_KEY ?? '').trim();
const BANK_NAME = (import.meta.env.VITE_BANK_NAME ?? '').trim();
const BANK_ACCOUNT_NAME = (import.meta.env.VITE_BANK_ACCOUNT_NAME ?? '').trim();
const BANK_ACCOUNT_NUMBER = (import.meta.env.VITE_BANK_ACCOUNT_NUMBER ?? '').trim();

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onUpdateQuotedPrice,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [preferredLine, setPreferredLine] = useState<'primary' | 'secondary'>('primary');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('paystack');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedAcct, setCopiedAcct] = useState(false);
  const [paystackStatus, setPaystackStatus] = useState<string | null>(null);
  const [paystackLoading, setPaystackLoading] = useState(false);

  const orderReference = useMemo(() => {
    const countPart = items.reduce((sum, item) => sum + item.quantity, 0);
    const idSeed = items.map((i) => i.productId.slice(-2)).join('').slice(0, 4).toUpperCase() || '00';
    return `EVT-${idSeed}${countPart}`;
  }, [items]);

  if (!isOpen) return null;

  const totalPieces = items.reduce((sum, item) => sum + item.quantity, 0);
  const quotedTotal = items.reduce(
    (sum, item) =>
      sum + (item.quotedUnitPrice && item.quotedUnitPrice > 0 ? item.quotedUnitPrice * item.quantity : 0),
    0
  );
  const hasUnquoted = items.some((item) => !item.quotedUnitPrice || item.quotedUnitPrice <= 0);
  const allQuoted = items.length > 0 && !hasUnquoted && quotedTotal > 0;

  const baseSummaryText = buildOrderSummaryText(items, customerName, deliveryNote);
  const phoneIntl =
    preferredLine === 'primary'
      ? BUSINESS_CONTACT.whatsappPrimaryIntl
      : BUSINESS_CONTACT.whatsappSecondaryIntl;

  const hasVerifiedBankDetails = Boolean(BANK_NAME && BANK_ACCOUNT_NAME && BANK_ACCOUNT_NUMBER);

  const buildPaymentMessageUrl = (methodLabel: string) => {
    const extraLines = [
      `Preferred Payment Method: ${methodLabel}`,
      `Order Reference: ${orderReference}`,
    ];
    if (customerEmail.trim()) {
      extraLines.push(`Email: ${customerEmail.trim()}`);
    }
    const fullMessage = `Hello Everything Valerie Thrift!\n\n${baseSummaryText}\n${extraLines.join('\n')}\n\nPlease confirm availability and send payment details. Thank you!`;
    return buildWhatsAppLink(phoneIntl, fullMessage);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(`${baseSummaryText}\nOrder Reference: ${orderReference}`);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyAccountNumber = async () => {
    if (!BANK_ACCOUNT_NUMBER) return;
    try {
      await navigator.clipboard.writeText(BANK_ACCOUNT_NUMBER);
      setCopiedAcct(true);
      window.setTimeout(() => setCopiedAcct(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleLaunchPaystack = () => {
    setPaystackStatus(null);

    if (!PAYSTACK_PUBLIC_KEY) {
      window.open(
        buildPaymentMessageUrl('Paystack Payment Link'),
        '_blank',
        'noopener,noreferrer'
      );
      return;
    }

    if (!allQuoted) {
      setPaystackStatus(
        'Enter your confirmed Naira unit price(s) above first, or request a Paystack payment link on WhatsApp.'
      );
      return;
    }

    const email = customerEmail.trim();
    if (!email || !email.includes('@')) {
      setPaystackStatus('Please enter a valid email address for your Paystack receipt.');
      return;
    }

    setPaystackLoading(true);
    const win = window as PaystackWindow;

    const launchPop = () => {
      if (!win.PaystackPop) {
        setPaystackLoading(false);
        setPaystackStatus('Unable to load Paystack checkout right now. Use WhatsApp Paystack Link instead.');
        return;
      }
      const handler = win.PaystackPop.setup({
        key: PAYSTACK_PUBLIC_KEY,
        email,
        amount: Math.round(quotedTotal * 100),
        currency: 'NGN',
        ref: `${orderReference}-${Date.now()}`,
        metadata: {
          custom_fields: [
            {
              display_name: 'Customer Name',
              variable_name: 'customer_name',
              value: customerName || 'Walk-in / Online Customer',
            },
            {
              display_name: 'Items',
              variable_name: 'items_count',
              value: `${totalPieces} pcs`,
            },
          ],
        },
        callback: (response) => {
          setPaystackLoading(false);
          setPaystackStatus(
            `Payment successful (Ref: ${response.reference}). You can now share your order confirmation on WhatsApp.`
          );
        },
        onClose: () => {
          setPaystackLoading(false);
        },
      });
      handler.openIframe();
    };

    if (win.PaystackPop) {
      launchPop();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    script.onload = launchPop;
    script.onerror = () => {
      setPaystackLoading(false);
      setPaystackStatus('Could not load Paystack script. Please request a Paystack payment link on WhatsApp.');
    };
    document.body.appendChild(script);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl border-l border-[#E4E4E7]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4E4E7] px-6 py-4">
          <div>
            <h2 className="font-editorial text-xl font-bold text-[#0A0A0A]">
              Shopping Bag &amp; Checkout
            </h2>
            <p className="text-xs text-zinc-500 tabular-nums mt-0.5">
              {totalPieces} {totalPieces === 1 ? 'piece' : 'pieces'} selected · Ref {orderReference}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E4E4E7] text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items & Payment Methods */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="w-10 h-10 text-zinc-300 mb-3" aria-hidden="true" />
              <p className="font-editorial text-lg font-semibold text-[#0A0A0A]">
                Your bag is currently empty
              </p>
              <p className="mt-1.5 text-sm text-zinc-500 max-w-xs">
                Select your pieces and sizes from our retail or wholesale collections to pay via Paystack, Bank Transfer, or WhatsApp.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#0A0A0A] text-white hover:bg-[#E6007A] transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-[#E4E4E7]">
                {items.map((item) => {
                  const lineTotal =
                    item.quotedUnitPrice && item.quotedUnitPrice > 0
                      ? item.quotedUnitPrice * item.quantity
                      : null;
                  return (
                    <li key={item.cartKey} className="py-4 first:pt-0">
                      <div className="flex gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-20 w-20 shrink-0 object-cover bg-[#F4F4F5] border border-[#E4E4E7]"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-[11px] uppercase tracking-wider text-zinc-500 truncate">
                                {item.category} · Size {item.size}
                              </p>
                              <h3 className="font-editorial text-sm font-semibold text-[#0A0A0A] truncate">
                                {item.name}
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.cartKey)}
                              aria-label={`Remove ${item.name}`}
                              className="p-1.5 text-zinc-400 hover:text-[#E6007A] transition-colors cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                            <div className="inline-flex items-center border border-[#E4E4E7]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.cartKey, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="h-8 w-8 inline-flex items-center justify-center text-[#0A0A0A] hover:bg-[#F4F4F5] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-9 text-center text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.cartKey, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="h-8 w-8 inline-flex items-center justify-center text-[#0A0A0A] hover:bg-[#F4F4F5] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <span className="text-xs font-semibold tabular-nums text-[#0A0A0A]">
                              {lineTotal !== null
                                ? formatNaira(lineTotal)
                                : 'Confirm price on WhatsApp'}
                            </span>
                          </div>

                          <div className="mt-2.5 flex items-center gap-2">
                            <label
                              htmlFor={`quote-${item.cartKey}`}
                              className="text-[11px] text-zinc-500 whitespace-nowrap"
                            >
                              Confirmed price (₦):
                            </label>
                            <input
                              id={`quote-${item.cartKey}`}
                              type="number"
                              min={0}
                              step={100}
                              placeholder="Enter ₦"
                              value={item.quotedUnitPrice ?? ''}
                              onChange={(e) => {
                                const val = e.target.value;
                                onUpdateQuotedPrice(
                                  item.cartKey,
                                  val === '' ? null : Math.max(0, Number(val))
                                );
                              }}
                              className="w-28 border border-[#E4E4E7] px-2 py-1 text-xs tabular-nums text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Customer Details */}
              <div className="border-t border-[#E4E4E7] pt-4 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                  Customer &amp; Delivery Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="cart-name" className="block text-xs text-zinc-600 mb-1">
                      Full Name
                    </label>
                    <input
                      id="cart-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Chidinma O."
                      className="w-full border border-[#E4E4E7] px-3 py-2 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cart-email" className="block text-xs text-zinc-600 mb-1">
                      Email (for Paystack receipt)
                    </label>
                    <input
                      id="cart-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border border-[#E4E4E7] px-3 py-2 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="cart-delivery" className="block text-xs text-zinc-600 mb-1">
                    Pickup or Delivery Address
                  </label>
                  <input
                    id="cart-delivery"
                    type="text"
                    value={deliveryNote}
                    onChange={(e) => setDeliveryNote(e.target.value)}
                    placeholder="e.g. Jakpa Road Pickup or Warri Delivery Address"
                    className="w-full border border-[#E4E4E7] px-3 py-2 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>
              </div>

              {/* Payment Method Selector: Paystack / Bank Transfer / WhatsApp */}
              <div className="border-t border-[#E4E4E7] pt-4 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                  Select Payment Method
                </h3>
                <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Payment methods">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={paymentMethod === 'paystack'}
                    onClick={() => setPaymentMethod('paystack')}
                    className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 text-xs font-semibold border transition-colors cursor-pointer ${
                      paymentMethod === 'paystack'
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                        : 'bg-white text-zinc-700 border-[#E4E4E7] hover:border-[#0A0A0A]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-[#E6007A]" aria-hidden="true" />
                    <span>Paystack</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={paymentMethod === 'bank_transfer'}
                    onClick={() => setPaymentMethod('bank_transfer')}
                    className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 text-xs font-semibold border transition-colors cursor-pointer ${
                      paymentMethod === 'bank_transfer'
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                        : 'bg-white text-zinc-700 border-[#E4E4E7] hover:border-[#0A0A0A]'
                    }`}
                  >
                    <Building2 className="w-4 h-4 text-[#E6007A]" aria-hidden="true" />
                    <span>Bank Transfer</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={paymentMethod === 'whatsapp'}
                    onClick={() => setPaymentMethod('whatsapp')}
                    className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 text-xs font-semibold border transition-colors cursor-pointer ${
                      paymentMethod === 'whatsapp'
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                        : 'bg-white text-zinc-700 border-[#E4E4E7] hover:border-[#0A0A0A]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 text-[#E6007A]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </button>
                </div>

                {/* Paystack Panel */}
                {paymentMethod === 'paystack' && (
                  <div className="border border-[#E4E4E7] bg-[#F4F4F5] p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#0A0A0A] inline-flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#E6007A]" aria-hidden="true" />
                        <span>Paystack Checkout (Card · Bank · USSD)</span>
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      {PAYSTACK_PUBLIC_KEY
                        ? 'Pay securely in Naira via Paystack once your confirmed item prices are entered.'
                        : 'Request an official Paystack payment link with your order summary on WhatsApp once prices and availability are confirmed.'}
                    </p>
                    {paystackStatus && (
                      <p className="text-xs font-medium text-[#E6007A]">{paystackStatus}</p>
                    )}
                  </div>
                )}

                {/* Bank Transfer Panel */}
                {paymentMethod === 'bank_transfer' && (
                  <div className="border border-[#E4E4E7] bg-[#F4F4F5] p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#0A0A0A] inline-flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-[#E6007A]" aria-hidden="true" />
                        <span>Direct Nigerian Bank Transfer</span>
                      </span>
                    </div>
                    {hasVerifiedBankDetails ? (
                      <div className="space-y-1.5 text-xs text-zinc-700">
                        <p>
                          Bank: <strong className="text-[#0A0A0A]">{BANK_NAME}</strong>
                        </p>
                        <p>
                          Account Name: <strong className="text-[#0A0A0A]">{BANK_ACCOUNT_NAME}</strong>
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <span className="tabular-nums font-semibold text-sm text-[#0A0A0A]">
                            {BANK_ACCOUNT_NUMBER}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyAccountNumber}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#E6007A] hover:underline cursor-pointer"
                          >
                            {copiedAcct ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Number</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-zinc-600 leading-relaxed">
                        Send your order summary below to our official WhatsApp line to receive Everything Valerie Thrift’s verified business bank account details and send your transfer receipt.
                      </p>
                    )}
                  </div>
                )}

                {/* WhatsApp Line Selector */}
                <div>
                  <span className="block text-xs text-zinc-600 mb-1.5">
                    Official WhatsApp Order Line
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPreferredLine('primary')}
                      className={`py-2 px-3 text-xs font-medium border tabular-nums cursor-pointer transition-colors ${
                        preferredLine === 'primary'
                          ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                          : 'bg-white text-zinc-700 border-[#E4E4E7] hover:border-[#0A0A0A]'
                      }`}
                    >
                      {BUSINESS_CONTACT.whatsappPrimary}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreferredLine('secondary')}
                      className={`py-2 px-3 text-xs font-medium border tabular-nums cursor-pointer transition-colors ${
                        preferredLine === 'secondary'
                          ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                          : 'bg-white text-zinc-700 border-[#E4E4E7] hover:border-[#0A0A0A]'
                      }`}
                    >
                      {BUSINESS_CONTACT.whatsappSecondary}
                    </button>
                  </div>
                </div>

                {/* Generated Order Summary */}
                <div className="bg-[#F4F4F5] p-3.5 border border-[#E4E4E7]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                      Order Summary
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E6007A] hover:underline cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="text-[11px] leading-relaxed text-zinc-700 whitespace-pre-wrap font-mono max-h-32 overflow-y-auto">
                    {baseSummaryText}
                  </pre>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {items.length > 0 && (
          <div className="border-t border-[#E4E4E7] bg-white px-6 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">Total Pieces</span>
              <span className="font-semibold tabular-nums text-[#0A0A0A]">{totalPieces}</span>
            </div>
            <div className="flex items-center justify-between text-base">
              <span className="font-semibold text-[#0A0A0A]">Estimated Total</span>
              <span className="font-bold tabular-nums text-[#0A0A0A]">
                {quotedTotal > 0
                  ? `${formatNaira(quotedTotal)}${hasUnquoted ? ' + unquoted' : ''}`
                  : 'Confirm via WhatsApp'}
              </span>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={onClearCart}
                className="px-4 py-3 text-xs font-semibold border border-[#E4E4E7] text-zinc-600 hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap"
              >
                Clear Bag
              </button>

              {paymentMethod === 'paystack' ? (
                <button
                  type="button"
                  disabled={paystackLoading}
                  onClick={handleLaunchPaystack}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-[#E6007A] text-white hover:bg-[#C8006A] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <CreditCard className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {paystackLoading
                      ? 'Opening Paystack...'
                      : PAYSTACK_PUBLIC_KEY && allQuoted
                        ? `Pay ${formatNaira(quotedTotal)} with Paystack`
                        : 'Pay via Paystack Link'}
                  </span>
                </button>
              ) : paymentMethod === 'bank_transfer' ? (
                <a
                  href={buildPaymentMessageUrl('Bank Transfer')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-[#0A0A0A] text-white hover:bg-[#E6007A] transition-colors whitespace-nowrap"
                >
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {hasVerifiedBankDetails
                      ? 'Send Transfer Receipt on WhatsApp'
                      : 'Get Bank Account on WhatsApp'}
                  </span>
                </a>
              ) : (
                <a
                  href={buildPaymentMessageUrl('WhatsApp Direct Checkout')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-[#E6007A] text-white hover:bg-[#C8006A] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Checkout on WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
