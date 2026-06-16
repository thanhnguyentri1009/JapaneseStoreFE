"use client";

import { useState } from "react";
import Link from "next/link";
import CustomCard, { type CustomCardProduct } from "@/common/components/CustomCard";
import ProductDetailModal from "@/components/product/ProductDetailModal";
import { routes } from "@/routes/Routers";

const PRODUCTS: CustomCardProduct[] = [
  {
    id: "1", name: "Honolulu 48 Colors Dual Tips Alcohol Art Markers", brand: "Ohuhu", series: "Honolulu",
    inkType: "Alcohol Based", colorCount: 48, nibType: "Dual Tip",
    price: 850000, discount: 170000, stock: 12, isActive: true, image: "🖊", imageBg: "#fff8ee",
    description: "Professional alcohol-based dual-tip markers with seamless blending and vibrant, long-lasting colors. Dries instantly with no smudging.",
    features: ["Dual Tip: Brush & Chisel / Brush & Fine", "48 Colors + 1 Colorless Blender", "Alcohol Based Ink, Dries Instantly", "Easy Blending, No Shading", "ACMI Non-Toxic Certified"],
  },
  {
    id: "2", name: "Pigma Micron Pen Set 6 Sizes", brand: "Sakura", series: "Pigma Micron",
    inkType: "Pigment Ink", nibType: "Needle Tip",
    price: 320000, stock: 8, isActive: true, image: "✒️", imageBg: "#f0f5ff",
    description: "Archival-quality pigment ink pens perfect for illustration, manga, and technical drawing. Waterproof and fade-resistant.",
    features: ["6 nib sizes: 005 / 01 / 02 / 03 / 05 / 08", "Waterproof & Fade Resistant", "Archival Pigment Ink", "Acid Free"],
  },
  {
    id: "3", name: "Zig Clean Color Real Brush Watercolor 48 Set", brand: "Kuretake", series: "Zig Clean Color",
    inkType: "Water Based", colorCount: 48, nibType: "Real Brush",
    price: 890000, discount: 134000, stock: 5, isActive: true, image: "🎨", imageBg: "#f5fff0",
    description: "Flexible real brush tip watercolor markers that behave like a real paintbrush. Ideal for lettering, painting, and illustration.",
    features: ["Real Brush Tip", "48 Vibrant Colors", "Water Based & Blendable", "Suitable for Lettering & Painting"],
  },
  {
    id: "4", name: "Copic Sketch Marker Set 12 Colors", brand: "Copic", series: "Copic Sketch",
    inkType: "Alcohol Based", colorCount: 12, nibType: "Dual Tip",
    price: 1250000, stock: 20, isActive: true, image: "🖋", imageBg: "#fdf5ee",
    description: "The industry-standard alcohol marker used by professionals worldwide. Refillable and replaceable nibs for lifetime use.",
    features: ["Dual Tip: Super Brush & Medium Broad", "Refillable Ink System", "Replaceable Nibs", "Blends Flawlessly"],
  },
  {
    id: "5", name: "Watercolor Paper A4 200gsm (25 Sheets)", brand: "Muse", series: "Premium",
    price: 145000, stock: 30, isActive: true, image: "📝", imageBg: "#eef5ff",
    description: "Cold-pressed cotton-blend watercolor paper with excellent absorbency and texture. Resistant to warping and buckling.",
    features: ["200gsm Cold Pressed", "25 Sheets per Pack", "Cotton Blend Fiber", "Resistant to Warping"],
  },
  {
    id: "6", name: "Aquash Water Brush Pen Set 3 Sizes", brand: "Pentel", series: "Aquash",
    nibType: "Water Brush",
    price: 210000, stock: 15, isActive: true, image: "🖌", imageBg: "#ffeef5",
    description: "Self-filling water brush pens with a squeezable barrel for on-the-go watercolor painting. Soft nylon bristles.",
    features: ["3 Sizes: Small / Medium / Large", "Self-Filling Barrel", "Portable & Travel-Friendly"],
  },
];

export default function BestSellers() {
  const [selectedProduct, setSelectedProduct] = useState<CustomCardProduct | null>(null);

  return (
    <section className="px-5 pb-5">
      <div className="flex justify-between items-baseline mb-[18px]">
        <h2 className="text-[16px] font-medium text-[#6b4226]">Best Sellers This Week</h2>
        <Link href={routes.PRODUCTS} className="text-[11px] text-[#c8956c]">
          View more →
        </Link>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {PRODUCTS.map((product) => (
          <CustomCard
            key={product.id}
            product={product}
            onClick={(p) => setSelectedProduct(p)}
            onAddToCart={(p) => console.log("add to cart", p.id)}
          />
        ))}
      </div>

      <ProductDetailModal
        product={selectedProduct}
        open={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, qty, nib) => console.log("add to cart", p.id, qty, nib)}
      />
    </section>
  );
}
