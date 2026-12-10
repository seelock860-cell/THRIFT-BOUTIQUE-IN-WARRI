/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import AboutAndContact from './components/AboutAndContact';
import CartDrawer from './components/CartDrawer';
import GallerySection from './components/GallerySection';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import PumpingWhatsAppButton from './components/PumpingWhatsAppButton';
import WholesaleSection from './components/WholesaleSection';
import {
  BOUTIQUE_IMAGES,
  BUSINESS_CONTACT,
  PRODUCTS,
  SHOP_CATEGORIES,
} from './data/boutiqueData';
import type {
  CartItem,
  HomepageShowcaseTab,
  Product,
  ShopCategory,
} from './types/boutique';

const CART_STORAGE_KEY = 'evt_warri_cart_v1';

const SHOWCASE_TABS: HomepageShowcaseTab[] = [
  'Featured',
  'New Arrivals',
  'Best Sellers',
];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showcaseTab, setShowcaseTab] = useState<HomepageShowcaseTab>('Featured');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ShopCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Storage unavailable
    }
  }, [cartItems]);

  const totalBagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const showcaseProducts = useMemo(
    () => PRODUCTS.filter((product) => product.highlight === showcaseTab),
    [showcaseTab]
  );

  const filteredShopProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (product: Product, size: string) => {
    const cartKey = `${product.id}__${size}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          size,
          quantity: 1,
          quotedUnitPrice: null,
        },
      ];
    });
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleUpdateQuotedPrice = (cartKey: string, price: number | null) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quotedUnitPrice: price } : item
      )
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A] overflow-x-clip">
      <Navbar
        cartCount={totalBagCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        {/* 1. LUXURY FULL-BLEED EDITORIAL HERO BANNER */}
        <section
          id="home"
          className="relative bg-[#0A0A0A] border-b border-[#E4E4E7] overflow-hidden"
        >
          <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[680px] flex items-end lg:items-center">
            <img
              src={BOUTIQUE_IMAGES.hero}
              alt="Everything Valerie Thrift luxury fashion editorial campaign featuring tailored black blazer, vintage denim, and hot-pink handbag"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-[52%_18%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/25 lg:bg-gradient-to-r lg:from-black/85 lg:via-black/45 lg:to-black/15"
            />

            <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.22em] text-[#FF4DA6] font-semibold">
                  {BUSINESS_CONTACT.businessName} · Along Jakpa Road, Warri
                </p>
                <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-white leading-[1.06] text-balance">
                  Elevated Thrift Fashion for Retail &amp; Wholesale
                </h1>
                <p className="mt-4 text-sm sm:text-base lg:text-lg text-zinc-200 leading-relaxed max-w-xl">
                  Welcome to <strong className="text-white">Everything Valerie Thrift</strong> — Warri’s luxury destination for hand-picked vintage tailoring, everyday essentials, and sorted bulk wholesale clothing bales.
                </p>

                {/* Primary Shop Now + Wholesale & Retail Options */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All');
                      scrollToSection('shop');
                    }}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider bg-[#E6007A] text-white hover:bg-[#C8006A] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <span>Shop Now</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('Thrift Collections');
                      scrollToSection('shop');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider bg-white text-[#0A0A0A] hover:bg-[#F4F4F5] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Retail Shopping</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('wholesale')}
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider border border-white/75 text-white bg-black/40 backdrop-blur-xs hover:bg-white hover:text-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Wholesale Bales</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PRODUCTS / NEW ARRIVALS / BEST SELLERS */}
        <section className="bg-[#F4F4F5] py-16 lg:py-20 border-b border-[#E4E4E7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 border-b border-[#E4E4E7]">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#E6007A] font-semibold">
                  Curated Highlights
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-bold text-[#0A0A0A]">
                  {showcaseTab === 'Featured' && 'Featured Products'}
                  {showcaseTab === 'New Arrivals' && 'New Arrivals'}
                  {showcaseTab === 'Best Sellers' && 'Best Sellers'}
                </h2>
              </div>

              <div
                className="inline-flex bg-white p-1 border border-[#E4E4E7]"
                role="tablist"
                aria-label="Homepage collection highlights"
              >
                {SHOWCASE_TABS.map((tab) => {
                  const active = showcaseTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setShowcaseTab(tab)}
                      className={`px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0A0A0A] text-white'
                          : 'text-zinc-600 hover:text-[#0A0A0A]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {showcaseProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 2. SHOP CATALOG (ALL 10 CATEGORIES) */}
        <section id="shop" className="bg-white py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#E4E4E7]">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#E6007A] font-semibold">
                  Retail &amp; Curated Collections
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#0A0A0A]">
                  Shop All Categories
                </h2>
                <p className="mt-2 text-sm sm:text-base text-zinc-600 max-w-xl">
                  Select your size, add pieces to your Shopping Bag for a combined WhatsApp order summary, or tap Order on WhatsApp on any item to confirm price and availability directly.
                </p>
              </div>

              {/* Search Catalog */}
              <div className="w-full lg:w-80">
                <label htmlFor="shop-search" className="sr-only">
                  Search products
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="shop-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search dresses, denim, hoodies..."
                    className="w-full border border-[#E4E4E7] bg-white pl-10 pr-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-zinc-400 focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 10 Product Category Filter Buttons */}
            <div
              className="mt-6 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Product categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'All'}
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === 'All'
                    ? 'bg-[#E6007A] text-white border-[#E6007A]'
                    : 'bg-white text-zinc-700 border-[#E4E4E7] hover:border-[#0A0A0A]'
                }`}
              >
                All Categories
              </button>

              {SHOP_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                        : 'bg-white text-zinc-700 border-[#E4E4E7] hover:border-[#0A0A0A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Product Grid */}
            {filteredShopProducts.length === 0 ? (
              <div className="mt-12 border border-[#E4E4E7] bg-[#F4F4F5] p-12 text-center">
                <Sparkles className="w-7 h-7 text-[#E6007A] mx-auto mb-3" aria-hidden="true" />
                <p className="font-editorial text-lg font-semibold text-[#0A0A0A]">
                  No matching items in this filter
                </p>
                <p className="mt-1 text-sm text-zinc-600">
                  Clear your search or view all boutique categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-5 px-5 py-2.5 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#E6007A] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredShopProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 4. WHOLESALE SECTION */}
        <WholesaleSection />

        {/* 6. GALLERY SECTION */}
        <GallerySection />

        {/* 5, 7, 9. ABOUT US, CONTACT US & FOOTER */}
        <AboutAndContact onNavigate={scrollToSection} />
      </main>

      {/* 3. SHOPPING CART DRAWER */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onUpdateQuotedPrice={handleUpdateQuotedPrice}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* FLOATING PUMPING WHATSAPP BUTTON */}
      <PumpingWhatsAppButton />
    </div>
  );
}
