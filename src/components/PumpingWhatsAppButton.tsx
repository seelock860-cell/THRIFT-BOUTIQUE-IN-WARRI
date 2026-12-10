import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/boutiqueData';
import { buildWhatsAppLink } from '../utils/whatsapp';

function WhatsAppLogo({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.615 4.648 1.782 6.673L2.56 29.57l7.064-1.852a13.28 13.28 0 0 0 6.38 1.622h.005c7.362 0 13.324-5.973 13.324-13.336 0-3.562-1.387-6.91-3.904-9.43A13.247 13.247 0 0 0 16.004 2.667Zm7.78 18.92c-.328.923-1.91 1.766-2.646 1.874-.675.1-1.53.142-2.47-.156-.57-.182-1.302-.424-2.238-.828-3.936-1.7-6.507-5.676-6.703-5.937-.196-.261-1.6-2.129-1.6-4.062 0-1.933 1.012-2.882 1.372-3.275.36-.392.785-.49 1.046-.49.261 0 .523.002.752.014.241.012.565-.092.884.674.328.786 1.114 2.716 1.212 2.912.098.196.163.425.033.686-.131.261-.196.425-.392.654-.196.229-.413.51-.589.686-.196.196-.401.409-.172.801.229.392 1.018 1.68 2.186 2.721 1.503 1.34 2.771 1.756 3.163 1.952.392.196.621.163.85-.098.229-.261.981-1.144 1.242-1.537.262-.392.523-.327.883-.196.36.131 2.288 1.08 2.68 1.275.392.196.654.295.752.458.098.163.098.948-.23 1.871Z" />
    </svg>
  );
}

export default function PumpingWhatsAppButton() {
  const [menuOpen, setMenuOpen] = useState(false);

  const primaryHref = buildWhatsAppLink(
    BUSINESS_CONTACT.whatsappPrimaryIntl,
    'Hello Everything Valerie Thrift! I am visiting your website and would like to order.'
  );
  const secondaryHref = buildWhatsAppLink(
    BUSINESS_CONTACT.whatsappSecondaryIntl,
    'Hello Everything Valerie Thrift! I am visiting your website and would like to order.'
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Quick Channel Popover */}
      {menuOpen && (
        <div
          role="dialog"
          aria-label="Choose WhatsApp or Telegram line"
          className="w-72 bg-white border border-[#0A0A0A] shadow-2xl p-4"
        >
          <div className="flex items-center justify-between pb-2.5 border-b border-[#E4E4E7]">
            <div>
              <p className="font-editorial text-sm font-bold text-[#0A0A0A]">
                Everything Valerie Thrift
              </p>
              <p className="text-[11px] text-zinc-500">
                Along Jakpa Road, Warri
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close WhatsApp menu"
              className="p-1 text-zinc-500 hover:text-[#0A0A0A] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 space-y-2">
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold bg-[#25D366] text-white hover:bg-[#1EBE5D] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Line 1</span>
              </span>
              <span className="tabular-nums">{BUSINESS_CONTACT.whatsappPrimary}</span>
            </a>

            <a
              href={secondaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#F4F4F5] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp Line 2</span>
              </span>
              <span className="tabular-nums">{BUSINESS_CONTACT.whatsappSecondary}</span>
            </a>

            <a
              href={BUSINESS_CONTACT.telegramChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2 text-xs font-medium text-zinc-700 hover:text-[#E6007A] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Telegram Channel</span>
              </span>
              <span>Join</span>
            </a>
          </div>
        </div>
      )}

      {/* Sleek Official Circular Pumping WhatsApp Button */}
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-label="Order or chat on WhatsApp with Everything Valerie Thrift"
        className="group relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 hover:bg-[#1EBE5D] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/65 animate-whatsapp-ring"
        />
        <WhatsAppLogo className="relative w-7 h-7 animate-whatsapp-pump" />
      </button>
    </div>
  );
}
