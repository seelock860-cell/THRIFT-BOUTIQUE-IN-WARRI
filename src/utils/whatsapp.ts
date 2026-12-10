import { BUSINESS_CONTACT } from '../data/boutiqueData';
import type { CartItem, Product, WholesalePackage } from '../types/boutique';

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppLink(phoneIntl: string, message: string): string {
  return `https://wa.me/${phoneIntl}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(
  product: Product,
  selectedSize: string,
  phoneIntl: string = BUSINESS_CONTACT.whatsappPrimaryIntl
): string {
  const message = [
    `Hello Everything Valerie Thrift!`,
    `I would like to order / confirm price & availability for:`,
    `• Item: ${product.name}`,
    `• Category: ${product.category}`,
    `• Preferred Size: ${selectedSize}`,
    ``,
    `Please let me know the price and availability. Thank you!`,
  ].join('\n');

  return buildWhatsAppLink(phoneIntl, message);
}

export function buildWholesaleWhatsAppUrl(
  pkg: WholesalePackage,
  selectedTier: string,
  phoneIntl: string = BUSINESS_CONTACT.whatsappPrimaryIntl
): string {
  const message = [
    `Hello Everything Valerie Thrift (Wholesale Desk)!`,
    `I am interested in ordering a wholesale package:`,
    `• Package: ${pkg.title}`,
    `• Quantity Tier: ${selectedTier}`,
    ``,
    `Please share current wholesale pricing and availability. Thank you!`,
  ].join('\n');

  return buildWhatsAppLink(phoneIntl, message);
}

export function buildOrderSummaryText(
  items: CartItem[],
  customerName: string,
  deliveryDetails: string
): string {
  const totalPieces = items.reduce((sum, item) => sum + item.quantity, 0);
  const quotedItems = items.filter((item) => item.quotedUnitPrice !== null && item.quotedUnitPrice > 0);
  const quotedSubtotal = quotedItems.reduce(
    (sum, item) => sum + (item.quotedUnitPrice ?? 0) * item.quantity,
    0
  );
  const hasUnquotedItems = items.some((item) => item.quotedUnitPrice === null || item.quotedUnitPrice <= 0);

  const lines = [
    `EVERYTHING VALERIE THRIFT — ORDER SUMMARY`,
    `Thrift Boutique in Warri (Along Jakpa Road, Warri, Delta State)`,
    `----------------------------------------`,
    ...items.map((item, idx) => {
      const pricePart =
        item.quotedUnitPrice && item.quotedUnitPrice > 0
          ? `${formatNaira(item.quotedUnitPrice)} each (Subtotal: ${formatNaira(item.quotedUnitPrice * item.quantity)})`
          : 'Confirm price on WhatsApp';
      return `${idx + 1}. ${item.name} [${item.category}] — Size: ${item.size} × ${item.quantity} | ${pricePart}`;
    }),
    `----------------------------------------`,
    `Total Pieces: ${totalPieces}`,
    quotedSubtotal > 0
      ? `Quoted Total: ${formatNaira(quotedSubtotal)}${hasUnquotedItems ? ' (+ unquoted items to confirm)' : ''}`
      : `Total Amount: Please confirm total price on WhatsApp`,
  ];

  if (customerName.trim()) {
    lines.push(`Customer Name: ${customerName.trim()}`);
  }
  if (deliveryDetails.trim()) {
    lines.push(`Pickup / Delivery Note: ${deliveryDetails.trim()}`);
  }

  return lines.join('\n');
}

export function buildCartCheckoutUrl(
  items: CartItem[],
  customerName: string,
  deliveryDetails: string,
  phoneIntl: string = BUSINESS_CONTACT.whatsappPrimaryIntl
): string {
  const summary = buildOrderSummaryText(items, customerName, deliveryDetails);
  const message = `Hello Everything Valerie Thrift! Here is my order summary:\n\n${summary}`;
  return buildWhatsAppLink(phoneIntl, message);
}
