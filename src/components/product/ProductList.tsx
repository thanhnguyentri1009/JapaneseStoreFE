'use client';

import { useState } from 'react';
import { SlidersHorizontal, Search, ChevronDown } from 'lucide-react';
import CustomCard, { type CustomCardProduct } from '@/common/components/CustomCard';
import ProductDetailModal from '@/components/product/ProductDetailModal';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from '@/components/ui/pagination';

// ─── Mock data ───────────────────────────────────────────────────────────────

const CATEGORIES = ['All', 'Marker', 'Pens & Ink', 'Watercolor', 'Drawing Paper', 'Accessories'];
const BRANDS = ['All', 'Ohuhu', 'Copic', 'Sakura', 'Kuretake', 'Muse', 'Pentel'];

const PRODUCTS: CustomCardProduct[] = [
  {
    id: '1',
    name: 'Honolulu 48 Colors Dual Tips Alcohol Art Markers',
    brand: 'Ohuhu',
    series: 'Honolulu',
    inkType: 'Alcohol Based',
    colorCount: 48,
    nibType: 'Dual Tip',
    price: 850000,
    discount: 170000,
    stock: 12,
    isActive: true,
    image: '🖊',
    imageBg: '#fff8ee',
    description:
      'Professional alcohol-based dual-tip markers with seamless blending and vibrant, long-lasting colors. Dries instantly with no smudging.',
    features: [
      'Dual Tip: Brush & Chisel / Brush & Fine',
      '48 Colors + 1 Colorless Blender',
      'Alcohol Based Ink, Dries Instantly',
      'Easy Blending, No Shading',
      'ACMI Non-Toxic Certified',
    ],
  },
  {
    id: '2',
    name: 'Pigma Micron Pen Set 6 Sizes',
    brand: 'Sakura',
    series: 'Pigma Micron',
    inkType: 'Pigment Ink',
    nibType: 'Needle Tip',
    price: 320000,
    stock: 8,
    isActive: true,
    image: '✒️',
    imageBg: '#f0f5ff',
    description:
      'Archival-quality pigment ink pens perfect for illustration, manga, and technical drawing. Waterproof and fade-resistant.',
    features: [
      '6 nib sizes: 005 / 01 / 02 / 03 / 05 / 08',
      'Waterproof & Fade Resistant',
      'Archival Pigment Ink',
      'Acid Free, Safe for All Papers',
    ],
  },
  {
    id: '3',
    name: 'Zig Clean Color Real Brush Watercolor 48 Set',
    brand: 'Kuretake',
    series: 'Zig Clean Color',
    inkType: 'Water Based',
    colorCount: 48,
    nibType: 'Real Brush',
    price: 890000,
    discount: 134000,
    stock: 5,
    isActive: true,
    image: '🎨',
    imageBg: '#f5fff0',
    description:
      'Flexible real brush tip watercolor markers that behave like a real paintbrush. Ideal for lettering, painting, and illustration.',
    features: [
      'Real Brush Tip',
      '48 Vibrant Colors',
      'Water Based & Blendable',
      'Flexible Nylon Brush',
      'Suitable for Lettering & Painting',
    ],
  },
  {
    id: '4',
    name: 'Copic Sketch Marker Set 12 Colors',
    brand: 'Copic',
    series: 'Copic Sketch',
    inkType: 'Alcohol Based',
    colorCount: 12,
    nibType: 'Dual Tip',
    price: 1250000,
    stock: 20,
    isActive: true,
    image: '🖋',
    imageBg: '#fdf5ee',
    description:
      'The industry-standard alcohol marker used by professionals worldwide. Refillable and replaceable nibs for lifetime use.',
    features: [
      'Dual Tip: Super Brush & Medium Broad',
      'Refillable Ink System',
      'Replaceable Nibs',
      '12 Artist-Selected Colors',
      'Blends Flawlessly',
    ],
  },
  {
    id: '5',
    name: 'Watercolor Paper A4 200gsm (25 Sheets)',
    brand: 'Muse',
    series: 'Premium',
    price: 145000,
    stock: 30,
    isActive: true,
    image: '📝',
    imageBg: '#eef5ff',
    description:
      'Cold-pressed cotton-blend watercolor paper with excellent absorbency and texture. Resistant to warping and buckling.',
    features: [
      '200gsm Cold Pressed',
      '25 Sheets per Pack',
      'Cotton Blend Fiber',
      'Resistant to Warping',
      'Works with Watercolor & Gouache',
    ],
  },
  {
    id: '6',
    name: 'Aquash Water Brush Pen Set 3 Sizes',
    brand: 'Pentel',
    series: 'Aquash',
    nibType: 'Water Brush',
    price: 210000,
    stock: 15,
    isActive: true,
    image: '🖌',
    imageBg: '#ffeef5',
    description:
      'Self-filling water brush pens with a squeezable barrel for on-the-go watercolor painting. Soft nylon bristles.',
    features: [
      '3 Sizes: Small / Medium / Large',
      'Self-Filling Barrel',
      'Soft Nylon Bristles',
      'Portable & Travel-Friendly',
    ],
  },
  {
    id: '7',
    name: 'Copic Sketch Marker BV000 Pale Berry',
    brand: 'Copic',
    series: 'Copic Sketch',
    inkType: 'Alcohol Based',
    nibType: 'Dual Tip',
    price: 185000,
    stock: 40,
    isActive: true,
    image: '🖊',
    imageBg: '#f5eeff',
    description:
      'Single Copic Sketch marker in BV000 Pale Berry. A soft pastel violet perfect for skin tones and floral illustrations.',
    features: ['Color: BV000 Pale Berry', 'Dual Tip: Super Brush & Medium Broad', 'Refillable', 'Replaceable Nib'],
  },
  {
    id: '8',
    name: 'Koi Watercolor Set 24 Colors Tin Box',
    brand: 'Sakura',
    series: 'Koi Watercolor',
    colorCount: 24,
    inkType: 'Water Based',
    price: 420000,
    discount: 50000,
    stock: 10,
    isActive: true,
    image: '🎨',
    imageBg: '#fff0f5',
    description:
      'Professional-grade pan watercolors in a classic tin box. Rich pigmentation with smooth color laydown and excellent lightfastness.',
    features: [
      '24 Colors + Water Brush',
      'High Pigment Concentration',
      'Excellent Lightfastness',
      'Re-wettable When Dry',
      'Includes Mixing Palette',
    ],
  },
  {
    id: '9',
    name: 'Fabriano Artistico Watercolor Paper A3 300gsm',
    brand: 'Muse',
    series: 'Artistico',
    price: 280000,
    stock: 0,
    isActive: true,
    image: '📄',
    imageBg: '#f5f5ee',
    description:
      '100% cotton professional watercolor paper with exceptional wet strength. Ideal for heavy washes and detailed studio work.',
    features: [
      '300gsm 100% Cotton',
      'Cold Pressed Texture',
      'High Wet Strength',
      '10 Sheets per Pack',
      'Museum Quality',
    ],
  },
];

const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Best Seller', value: 'best_seller' },
];

const PAGE_SIZE = 12;

// ─── Component ───────────────────────────────────────────────────────────────

export default function ProductList() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeBrand, setActiveBrand] = useState('All');
  const [sort, setSort] = useState('newest');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<CustomCardProduct | null>(null);

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'All' || true;
    const matchBrand = activeBrand === 'All' || p.brand === activeBrand;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.brand ?? '').toLowerCase().includes(search.toLowerCase()) ||
      (p.series ?? '').toLowerCase().includes(search.toLowerCase());
    return matchCat && matchBrand && matchSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col min-h-[calc(100vh-65px)]">
      {/* Page header */}
      <div className="mb-5">
        <h1 className="text-[25px] font-medium text-[#6b4226]">Products</h1>
        <p className="text-[15px] text-[#7a5c42] mt-1">{filtered.length} products</p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-2 bg-white border border-[#e8d8c8] rounded-xl px-3 py-2 flex-1 min-w-[200px]">
          <Search size={18} className="text-[#b08060] shrink-0" />
          <input
            type="text"
            placeholder="Search products, brands..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="text-[15px] text-[#3d2b1a] outline-none w-full bg-transparent placeholder:text-[#b08060]"
          />
        </div>
        <div className="flex items-center gap-2 bg-white border border-[#e8d8c8] rounded-xl px-3 py-2">
          <SlidersHorizontal size={18} className="text-[#b08060]" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="text-[15px] text-[#3d2b1a] outline-none bg-transparent cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Sidebar + Grid row ── */}
      <div className="flex gap-6 flex-1">
        <aside className="w-[220px] shrink-0">
          <div className="bg-white border border-[#e8d8c8] rounded-2xl overflow-hidden sticky top-[80px]">
            {/* Category dropdown */}
            <div className="border-b border-[#e8d8c8]">
              <button className="w-full flex items-center justify-between px-5 py-3 text-[14px] font-medium text-[#3d2b1a] hover:bg-[#fdf8f2] transition-colors cursor-pointer">
                Category
              </button>
              <div className="px-4 pb-3 flex flex-col gap-0.5 mt-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCategory(cat);
                      setPage(1);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-[14px] transition-colors cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-[#f0dcc8] text-[#6b4226] font-medium'
                        : 'text-[#7a5c42] hover:bg-[#fdf8f2]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand dropdown */}
            <div>
              <button className="w-full flex items-center justify-between px-5 py-3 text-[14px] font-medium text-[#3d2b1a] hover:bg-[#fdf8f2] transition-colors cursor-pointer">
                Brand
              </button>

              <div className="px-4 pb-3 flex flex-col gap-0.5 mt-2">
                {BRANDS.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => {
                      setActiveBrand(brand);
                      setPage(1);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-[14px] transition-colors cursor-pointer ${
                      activeBrand === brand
                        ? 'bg-[#f0dcc8] text-[#6b4226] font-medium'
                        : 'text-[#7a5c42] hover:bg-[#fdf8f2]'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* ── Main content ── */}
        <div className="flex-1 flex flex-col">
          {/* Grid */}
          <div>
            {paginated.length > 0 ? (
              <div className="grid grid-cols-3 gap-3">
                {paginated.map((product) => (
                  <CustomCard key={product.id} product={product} onClick={(p) => setSelectedProduct(p)} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 text-[#b08060] text-[15px]">No products found.</div>
            )}
          </div>

          {/* Pagination */}
          <div className="mt-auto pt-10">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    aria-disabled={currentPage === 1}
                    className={currentPage === 1 ? 'pointer-events-none opacity-40' : 'cursor-pointer'}
                  />
                </PaginationItem>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
                  const showPage = n === 1 || n === totalPages || Math.abs(n - currentPage) <= 1;
                  const showEllipsisBefore = n === currentPage - 2 && currentPage > 3;
                  const showEllipsisAfter = n === currentPage + 2 && currentPage < totalPages - 2;

                  if (showEllipsisBefore || showEllipsisAfter) {
                    return (
                      <PaginationItem key={`ellipsis-${n}`}>
                        <PaginationEllipsis />
                      </PaginationItem>
                    );
                  }
                  if (!showPage) return null;
                  return (
                    <PaginationItem key={n}>
                      <PaginationLink
                        isActive={n === currentPage}
                        onClick={() => setPage(n)}
                        className="cursor-pointer"
                      >
                        {n}
                      </PaginationLink>
                    </PaginationItem>
                  );
                })}

                <PaginationItem>
                  <PaginationNext
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    aria-disabled={currentPage === totalPages}
                    className={currentPage === totalPages ? 'pointer-events-none opacity-40' : 'cursor-pointer'}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </div>
      {/* end sidebar+grid row */}

      <ProductDetailModal
        product={selectedProduct}
        open={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, qty, nib) => console.log('add to cart', p.id, qty, nib)}
      />
    </div>
  );
}
