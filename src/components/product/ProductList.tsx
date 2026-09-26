'use client';

import { useState, useEffect, useCallback } from 'react';
import { SlidersHorizontal, Search, Filter } from 'lucide-react';
import CustomCard, { type CustomCardProduct } from '@/common/components/CustomCard';
import ProductDetailModal from '@/components/product/ProductDetailModal';
import productService from '@/services/productService';
import { usePagination } from '@/hooks/usePagination';
import { Input } from '@/components/ui/input';
import type { Product } from '@/types/product';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from '@/components/ui/pagination';

const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Best Seller', value: 'best_seller' },
];

const PER_PAGE_OPTIONS = [10, 20, 50];

function mapToCardProduct(p: Product): CustomCardProduct {
  return {
    id: p.id,
    name: p.name,
    brand: p.brand?.name,
    series: p.series,
    nibType: p.detail?.nibType,
    inkType: p.detail?.inkType,
    size: p.detail?.size,
    price: Number(p.price),
    discount: p.discount !== undefined ? Number(p.discount) : undefined,
    stock: p.detail?.stock ?? 0,
    isActive: p.detail?.isActive ?? false,
    description: p.detail?.descriptions ?? undefined,
    features: p.features,
    image: p.image,
  };
}

export default function ProductList() {
  const [products, setProducts] = useState<CustomCardProduct[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState('newest');
  const [search, setSearch] = useState('');
  const [size, setSize] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<CustomCardProduct | null>(null);

  const { page, perPage, totalPages, handlePageChange, handlePerPageChange } = usePagination({
    initialPage: 1,
    initialPerPage: PER_PAGE_OPTIONS[0],
  });

  const fetchProducts = useCallback(() => {
    setLoading(true);
    productService
      .getProducts({
        page,
        perPage,
        searchText: search || undefined,
        size: size ? Number(size) : undefined,
        sort,
      })
      .then((res) => {
        setProducts(res.data.items.map(mapToCardProduct));
        setTotal(res.data.total);
      })
      .finally(() => setLoading(false));
  }, [page, perPage, search, size, sort]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  function handleSearchChange(value: string) {
    setSearch(value);
    handlePageChange(1);
  }

  function handleSizeChange(value: string) {
    setSize(value.replace(/\D/g, ''));
    handlePageChange(1);
  }

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-6 flex flex-col min-h-[calc(100vh-65px)]">
      {/* Page header */}
      <div className="mb-5">
        <h1 className="text-[25px] font-medium text-[#6b4226]">Products</h1>
        <p className="text-[15px] text-[#7a5c42] mt-1">{total} products</p>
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
          <Filter size={18} className="text-[#b08060] shrink-0" />
          <Input
            type="number"
            min={1}
            placeholder="Size"
            value={size}
            onChange={(e) => handleSizeChange(e.target.value)}
            className="w-[90px] h-auto border-0 shadow-none p-0 text-[15px] text-[#3d2b1a] focus-visible:ring-0"
          />
        </div>
        <div className="flex items-center gap-2 bg-white border border-[#e8d8c8] rounded-xl px-3 py-2">
          <SlidersHorizontal size={18} className="text-[#b08060]" />
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              handlePageChange(1);
            }}
            className="text-[15px] text-[#3d2b1a] outline-none bg-transparent cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2 bg-white border border-[#e8d8c8] rounded-xl px-3 py-2">
          <span className="text-[14px] text-[#b08060] shrink-0">Show</span>
          <select
            value={perPage}
            onChange={(e) => handlePerPageChange(Number(e.target.value))}
            className="text-[15px] text-[#3d2b1a] outline-none bg-transparent cursor-pointer"
          >
            {PER_PAGE_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: perPage }).map((_, i) => (
              <div key={i} className="bg-white border border-[#e8d8c8] rounded-xl h-[200px] animate-pulse" />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <CustomCard key={product.id} product={product} onClick={(p) => setSelectedProduct(p)} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-[#b08060] text-[15px]">No products found.</div>
        )}

        {/* Pagination */}
        <div className="mt-auto pt-10">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => handlePageChange(Math.max(1, page - 1))}
                  aria-disabled={page === 1}
                  className={page === 1 ? 'pointer-events-none opacity-40' : 'cursor-pointer'}
                />
              </PaginationItem>

              {Array.from({ length: totalPages(total) }, (_, i) => i + 1).map((n) => {
                const pages = totalPages(total);
                const showPage = n === 1 || n === pages || Math.abs(n - page) <= 1;
                const showEllipsisBefore = n === page - 2 && page > 3;
                const showEllipsisAfter = n === page + 2 && page < pages - 2;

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
                      isActive={n === page}
                      onClick={() => handlePageChange(n)}
                      className="cursor-pointer"
                    >
                      {n}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}

              <PaginationItem>
                <PaginationNext
                  onClick={() => handlePageChange(Math.min(totalPages(total), page + 1))}
                  aria-disabled={page === totalPages(total)}
                  className={page === totalPages(total) ? 'pointer-events-none opacity-40' : 'cursor-pointer'}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        open={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, qty, nib) => console.log('add to cart', p.id, qty, nib)}
      />
    </div>
  );
}
