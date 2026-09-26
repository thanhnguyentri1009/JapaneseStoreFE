"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CustomCard, { type CustomCardProduct } from "@/common/components/CustomCard";
import ProductDetailModal from "@/components/product/ProductDetailModal";
import { mapToCardProduct } from "@/lib/mapToCardProduct";
import productService from "@/services/productService";
import statisticsService from "@/services/statisticsService";
import { routes } from "@/routes/Routers";

const LIMIT = 6;

export default function BestSellers() {
  const [products, setProducts] = useState<CustomCardProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<CustomCardProduct | null>(null);

  useEffect(() => {
    let cancelled = false;

    // The statistics endpoint only returns id/name/image/sales, so fetch each product
    // for price, stock and details. Products that fail to load are skipped.
    statisticsService
      .getTopSellingProducts({ limit: LIMIT })
      .then((res) =>
        Promise.allSettled(res.data.map((item) => productService.getProductById(item.productId)))
      )
      .then((results) => {
        if (cancelled) return;
        setProducts(
          results.flatMap((r) => (r.status === "fulfilled" ? [mapToCardProduct(r.value.data)] : []))
        );
      })
      .catch(() => {
        if (!cancelled) setProducts([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="px-5 pb-5">
      <div className="flex justify-between items-baseline mb-[18px]">
        <h2 className="text-[16px] font-medium text-[#6b4226]">Best Sellers This Month</h2>
        <Link href={routes.PRODUCTS} className="text-[11px] text-[#c8956c]">
          View more →
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-3 gap-2.5">
          {Array.from({ length: LIMIT }).map((_, i) => (
            <div key={i} className="bg-white border border-[#e8d8c8] rounded-xl h-[320px] animate-pulse" />
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-3 gap-2.5">
          {products.map((product) => (
            <CustomCard
              key={product.id}
              product={product}
              onClick={(p) => setSelectedProduct(p)}
              onAddToCart={(p) => console.log("add to cart", p.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 text-[#b08060] text-[13px]">No best sellers yet this month.</div>
      )}

      <ProductDetailModal
        product={selectedProduct}
        open={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, qty, nib) => console.log("add to cart", p.id, qty, nib)}
      />
    </section>
  );
}
