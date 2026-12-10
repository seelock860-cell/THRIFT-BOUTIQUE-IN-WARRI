import { Instagram, MapPin, MessageCircle, Send } from 'lucide-react';
import { BOUTIQUE_IMAGES, BUSINESS_CONTACT } from '../data/boutiqueData';
import { buildWhatsAppLink } from '../utils/whatsapp';

interface AboutAndContactProps {
  onNavigate: (sectionId: string) => void;
}

export default function AboutAndContact({ onNavigate }: AboutAndContactProps) {
  const whatsappPrimaryHref = buildWhatsAppLink(
    BUSINESS_CONTACT.whatsappPrimaryIntl,
    'Hello Everything Valerie Thrift! I would like to make an enquiry.'
  );
  const whatsappSecondaryHref = buildWhatsAppLink(
    BUSINESS_CONTACT.whatsappSecondaryIntl,
    'Hello Everything Valerie Thrift! I would like to make an enquiry.'
  );

  return (
    <>
      {/* ABOUT US SECTION */}
      <section id="about" className="bg-white py-20 lg:py-24 border-t border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#E6007A] font-semibold">
                  About Us · {BUSINESS_CONTACT.businessName}
                </p>
                <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold text-[#0A0A0A] text-balance">
                  Curated Luxury Thrift Fashion in the Heart of Warri
                </h2>
                <div className="mt-6 space-y-4 text-base text-zinc-700 leading-relaxed">
                  <p>
                    <strong className="text-[#0A0A0A]">Everything Valerie Thrift</strong> is a premier thrift fashion boutique located along Jakpa Road in Warri, Delta State, Nigeria. We bring an elevated, boutique-grade shopping experience to pre-loved and curated international fashion.
                  </p>
                  <p>
                    Whether you are shopping single retail pieces for your personal wardrobe or sourcing sorted wholesale clothing bundles for your own retail store, every garment in our collection is inspected for fabric quality, structure, and clean finishing.
                  </p>
                  <p>
                    From crisp women’s dresses and tailored blazers to men’s graphic tees, hoodies, denim jeans, trousers, shorts, and children’s wear, we make ordering effortless both in-person in Warri and online via WhatsApp and Telegram.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E4E4E7] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Showroom Location</p>
                  <p className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                    Along Jakpa Road, Warri
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Shopping Options</p>
                  <p className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                    Retail & Wholesale Bales
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Direct Concierge</p>
                  <p className="mt-1 text-sm font-semibold text-[#0A0A0A]">
                    WhatsApp & Telegram Ordering
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[340px] bg-[#F4F4F5] border border-[#E4E4E7] overflow-hidden">
                <img
                  src={BOUTIQUE_IMAGES.boutiqueInterior}
                  alt="Everything Valerie Thrift boutique interior along Jakpa Road, Warri"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT US SECTION */}
      <section id="contact" className="bg-[#F4F4F5] py-20 lg:py-24 border-t border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#E6007A] font-semibold">
              Contact Us
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold text-[#0A0A0A] text-balance">
              Visit Our Boutique or Order Direct
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              Reach Everything Valerie Thrift directly through any of our official WhatsApp, Instagram, or Telegram channels below for retail orders, sizing confirmation, and wholesale inquiries.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Location */}
            <div className="bg-white border border-[#E4E4E7] p-6 flex flex-col justify-between">
              <div>
                <MapPin className="w-5 h-5 text-[#E6007A]" aria-hidden="true" />
                <h3 className="mt-4 font-editorial text-lg font-semibold text-[#0A0A0A]">
                  Location
                </h3>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  Along Jakpa Road, Warri, Delta State, Nigeria.
                </p>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Thrift Boutique in Warri
              </p>
            </div>

            {/* WhatsApp Lines */}
            <div className="bg-white border border-[#E4E4E7] p-6 flex flex-col justify-between">
              <div>
                <MessageCircle className="w-5 h-5 text-[#E6007A]" aria-hidden="true" />
                <h3 className="mt-4 font-editorial text-lg font-semibold text-[#0A0A0A]">
                  WhatsApp Orders
                </h3>
                <p className="mt-2 text-sm text-zinc-600 tabular-nums">
                  {BUSINESS_CONTACT.whatsappPrimary}
                  <br />
                  {BUSINESS_CONTACT.whatsappSecondary}
                </p>
              </div>
              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={whatsappPrimaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#E6007A] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp {BUSINESS_CONTACT.whatsappPrimary}</span>
                </a>
                <a
                  href={whatsappSecondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#F4F4F5] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#E6007A]" aria-hidden="true" />
                  <span>WhatsApp {BUSINESS_CONTACT.whatsappSecondary}</span>
                </a>
              </div>
            </div>

            {/* Instagram */}
            <div className="bg-white border border-[#E4E4E7] p-6 flex flex-col justify-between">
              <div>
                <Instagram className="w-5 h-5 text-[#E6007A]" aria-hidden="true" />
                <h3 className="mt-4 font-editorial text-lg font-semibold text-[#0A0A0A]">
                  Instagram
                </h3>
                <p className="mt-2 text-sm text-zinc-600">
                  {BUSINESS_CONTACT.instagramHandle}
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  Follow daily outfit drops, styling reels, and new stock previews.
                </p>
              </div>
              <div className="mt-5">
                <a
                  href={BUSINESS_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#E6007A] transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Follow on Instagram</span>
                </a>
              </div>
            </div>

            {/* Telegram & Channel */}
            <div className="bg-white border border-[#E4E4E7] p-6 flex flex-col justify-between">
              <div>
                <Send className="w-5 h-5 text-[#E6007A]" aria-hidden="true" />
                <h3 className="mt-4 font-editorial text-lg font-semibold text-[#0A0A0A]">
                  Telegram & Channel
                </h3>
                <p className="mt-2 text-sm text-zinc-600 tabular-nums">
                  Direct: {BUSINESS_CONTACT.telegramPhone}
                  <br />
                  Channel: {BUSINESS_CONTACT.telegramChannelLabel}
                </p>
              </div>
              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={BUSINESS_CONTACT.telegramChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#E6007A] text-white hover:bg-[#C8006A] transition-colors whitespace-nowrap"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Join Telegram Channel</span>
                </a>
                <a
                  href={BUSINESS_CONTACT.telegramPhoneUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#F4F4F5] transition-colors whitespace-nowrap"
                >
                  <Send className="w-3.5 h-3.5 text-[#E6007A]" aria-hidden="true" />
                  <span>Message on Telegram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0A0A0A] text-zinc-300 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-zinc-800">
            {/* Business Name & Location */}
            <div>
              <h2 className="font-editorial text-lg font-bold text-white">
                EVERYTHING VALERIE THRIFT
              </h2>
              <p className="mt-1 text-xs uppercase tracking-widest text-[#E6007A]">
                {BUSINESS_CONTACT.businessName}
              </p>
              <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                {BUSINESS_CONTACT.location}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'Shop Collections', id: 'shop' },
                  { label: 'Wholesale Packages', id: 'wholesale' },
                  { label: 'Boutique Gallery', id: 'gallery' },
                  { label: 'About Us', id: 'about' },
                  { label: 'Contact Us', id: 'contact' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                      className="text-zinc-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Contact Information
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-400 tabular-nums">
                <li>
                  WhatsApp:{' '}
                  <a
                    href={whatsappPrimaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#E6007A] transition-colors"
                  >
                    {BUSINESS_CONTACT.whatsappPrimary}
                  </a>
                </li>
                <li>
                  WhatsApp:{' '}
                  <a
                    href={whatsappSecondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#E6007A] transition-colors"
                  >
                    {BUSINESS_CONTACT.whatsappSecondary}
                  </a>
                </li>
                <li>
                  Telegram:{' '}
                  <a
                    href={BUSINESS_CONTACT.telegramPhoneUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#E6007A] transition-colors"
                  >
                    {BUSINESS_CONTACT.telegramPhone}
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                Social Channels
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={BUSINESS_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-[#E6007A] transition-colors"
                  >
                    Instagram: {BUSINESS_CONTACT.instagramHandle}
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_CONTACT.telegramChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-[#E6007A] transition-colors"
                  >
                    Telegram Channel: {BUSINESS_CONTACT.telegramChannelLabel}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>
              © {new Date().getFullYear()} Everything Valerie Thrift ({BUSINESS_CONTACT.businessName}). All rights reserved.
            </p>
            <p>Along Jakpa Road, Warri, Delta State, Nigeria.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
