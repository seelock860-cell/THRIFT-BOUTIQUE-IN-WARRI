import { useState } from 'react';
import { MessageCircle, Package } from 'lucide-react';
import { WHOLESALE_PACKAGES } from '../data/boutiqueData';
import type { WholesalePackage } from '../types/boutique';
import { buildWholesaleWhatsAppUrl } from '../utils/whatsapp';

function WholesaleCard({ pkg }: { pkg: WholesalePackage }) {
  const [selectedTier, setSelectedTier] = useState<string>(pkg.quantityTiers[0]);
  const [imgError, setImgError] = useState(false);

  return (
    <article className="flex flex-col bg-[#141414] border border-zinc-800 transition-colors duration-200 hover:border-zinc-600">
      <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
        {!imgError ? (
          <img
            src={pkg.image}
            alt={pkg.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-900 p-6 text-center">
            <Package className="w-8 h-8 text-[#E6007A] mb-2" aria-hidden="true" />
            <span className="font-editorial text-sm font-semibold text-white">{pkg.title}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs uppercase tracking-wider text-[#E6007A] font-semibold">
          {pkg.audience}
        </p>
        <h3 className="mt-2 font-editorial text-xl font-semibold text-white">
          {pkg.title}
        </h3>
        <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
          {pkg.description}
        </p>

        {/* Quantity Information */}
        <div className="mt-4 pt-4 border-t border-zinc-800 space-y-2.5">
          <p className="text-xs text-zinc-400 leading-relaxed">
            <span className="text-white font-semibold">Quantity Info:</span> {pkg.quantityInfo}
          </p>
          <p className="text-xs font-semibold text-white tabular-nums">
            {pkg.priceDisplay}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1" role="radiogroup" aria-label={`Select bundle size for ${pkg.title}`}>
            {pkg.quantityTiers.map((tier) => {
              const active = selectedTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedTier(tier)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E6007A] text-white border-[#E6007A]'
                      : 'bg-transparent text-zinc-300 border-zinc-700 hover:border-white'
                  }`}
                >
                  {tier}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 pt-2">
          <a
            href={buildWholesaleWhatsAppUrl(pkg, selectedTier)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-xs font-semibold tracking-wide bg-white text-[#0A0A0A] hover:bg-[#E6007A] hover:text-white transition-colors duration-200 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Contact for Wholesale Orders</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function WholesaleSection() {
  return (
    <section
      id="wholesale"
      className="bg-[#0A0A0A] text-white py-20 lg:py-24 border-t border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-zinc-800">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#E6007A] font-semibold">
              Bulk Supply & Reseller Program
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold text-white text-balance">
              Wholesale Clothing Packages
            </h2>
            <p className="mt-3 text-base text-zinc-300 leading-relaxed">
              Built for boutique owners, market vendors, and online fashion entrepreneurs across Warri, Delta State, and Nigeria. Select your preferred bale tier and connect directly with our wholesale desk for current quotes.
            </p>
          </div>
          <div className="text-sm text-zinc-400">
            <p className="text-white font-semibold">Transparent Wholesale Policy</p>
            <p className="mt-1">Bale quotes are confirmed directly on WhatsApp based on current shipment availability.</p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {WHOLESALE_PACKAGES.map((pkg) => (
            <WholesaleCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}
