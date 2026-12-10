import { useState } from 'react';
import { Camera } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/boutiqueData';
import type { GalleryItem } from '../types/boutique';

type GalleryFilter = 'All' | GalleryItem['theme'];

const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Clothing Collections',
  'Packaging',
  'Customer Orders',
  'Store Activities',
];

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.theme === activeFilter);

  return (
    <section id="gallery" className="bg-[#F4F4F5] py-20 lg:py-24 border-t border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10 border-b border-[#E4E4E7]">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#E6007A] font-semibold">
              Inside Our Warri Boutique
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold text-[#0A0A0A] text-balance">
              Store Gallery & Packaging
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-zinc-600 max-w-xl leading-relaxed">
              A closer look at our curated garment racks, signature boutique packaging, customer order preparation, and daily showroom styling along Jakpa Road.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter gallery by activity">
            {GALLERY_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-white text-zinc-700 border-[#E4E4E7] hover:border-[#0A0A0A]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="group bg-white border border-[#E4E4E7] overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-200">
                {!failedImages[item.id] ? (
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.theme}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className={`h-full w-full object-cover ${item.imagePosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4F4F5] p-6 text-center">
                    <Camera className="w-7 h-7 text-zinc-400 mb-2" aria-hidden="true" />
                    <span className="font-editorial text-sm text-[#0A0A0A]">{item.title}</span>
                  </div>
                )}
              </div>
              <figcaption className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#E6007A] font-semibold">
                    {item.theme}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-lg font-semibold text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
