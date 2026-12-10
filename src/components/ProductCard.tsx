import { useState } from 'react';
import { Check, MessageCircle, ShoppingBag, Shirt } from 'lucide-react';
import type { Product } from '../types/boutique';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: string) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] ?? 'Standard');
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-white border border-[#E4E4E7] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A0A0A]">
      {/* Product Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F4F5]">
        {!imgError ? (
          <img
            src={product.image}
            alt={`${product.name} — ${product.category} at Everything Valerie Thrift`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover ${product.imagePosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4F4F5] to-[#E4E4E7] p-6 text-center">
            <Shirt className="w-8 h-8 text-zinc-400 mb-2" aria-hidden="true" />
            <span className="font-editorial text-sm font-semibold text-[#0A0A0A]">
              {product.name}
            </span>
          </div>
        )}
      </div>

      {/* Product Metadata & Controls */}
      <div className="flex flex-1 flex-col p-5">
        {/* Unboxed metadata with typographic separator */}
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-500">
          <span>{product.category}</span>
          {product.highlight && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#E6007A] font-semibold">{product.highlight}</span>
            </>
          )}
        </div>

        <h3 className="mt-2 font-editorial text-lg font-semibold text-[#0A0A0A] leading-snug">
          {product.name}
        </h3>

        {/* Price Field — Strictly honest, never invented */}
        <p className="mt-1.5 text-sm font-semibold text-[#0A0A0A] tabular-nums">
          {product.priceDisplay}
        </p>

        <p className="mt-2 text-sm text-zinc-600 leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Available Sizes */}
        <div className="mt-4 pt-4 border-t border-zinc-100">
          <div className="flex items-center justify-between text-xs text-zinc-500 mb-2">
            <span>Available Sizes</span>
            <span>{product.availabilityNote}</span>
          </div>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Select size for ${product.name}`}>
            {product.sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedSize(size)}
                  className={`min-h-[34px] px-2.5 py-1 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-white text-zinc-700 border-[#E4E4E7] hover:border-[#0A0A0A]'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 cursor-pointer whitespace-nowrap ${
              justAdded
                ? 'bg-[#E6007A] text-white'
                : 'bg-[#0A0A0A] text-white hover:bg-[#E6007A]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>

          <a
            href={buildProductWhatsAppUrl(product, selectedSize)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border border-[#0A0A0A] text-[#0A0A0A] bg-white hover:bg-[#F4F4F5] transition-colors duration-200 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#E6007A]" aria-hidden="true" />
            <span>WhatsApp Order</span>
          </a>
        </div>
      </div>
    </article>
  );
}
