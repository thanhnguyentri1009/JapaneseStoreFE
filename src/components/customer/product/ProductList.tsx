"use client";

import { useState } from "react";
import { SlidersHorizontal, Search } from "lucide-react";
import CustomCard, { type CustomCardProduct } from "@/common/CustomCard";

// ─── Mock data ───────────────────────────────────────────────────────────────

const CATEGORIES = ["Tất cả", "Marker", "Bút & Mực", "Màu nước", "Giấy vẽ", "Phụ kiện"];

const PRODUCTS: CustomCardProduct[] = [
  { id: "1", name: "Bộ marker 48 màu alcohol", series: "Ohuhu", price: 850000, discount: 170000, stock: 12, isActive: true, image: "🖊", imageBg: "#fff8ee" },
  { id: "2", name: "Bút pigma micron 6 size", series: "Sakura", price: 320000, stock: 8, isActive: true, image: "✒️", imageBg: "#f0f5ff" },
  { id: "3", name: "Màu nước zig clean color", series: "Kuretake", price: 890000, discount: 134000, stock: 5, isActive: true, image: "🎨", imageBg: "#f5fff0" },
  { id: "4", name: "Sketch marker set 12 màu", series: "Copic", price: 1250000, stock: 20, isActive: true, image: "🖋", imageBg: "#fdf5ee" },
  { id: "5", name: "Giấy vẽ màu nước A4 200gsm", series: "Muse", price: 145000, stock: 30, isActive: true, image: "📝", imageBg: "#eef5ff" },
  { id: "6", name: "Cọ lông sóc số 8 chính hãng", series: "Pentel", price: 210000, stock: 15, isActive: true, image: "🖌", imageBg: "#ffeef5" },
  { id: "7", name: "Copic sketch marker BV000", series: "Copic", price: 185000, stock: 40, isActive: true, image: "🖊", imageBg: "#f5eeff" },
  { id: "8", name: "Bộ màu nước 24 màu hộp sắt", series: "Sakura", price: 420000, discount: 50000, stock: 10, isActive: true, image: "🎨", imageBg: "#fff0f5" },
  { id: "9", name: "Giấy Fabriano A3 300gsm", series: "Muse", price: 280000, stock: 0, isActive: true, image: "📄", imageBg: "#f5f5ee" },
];

const SORT_OPTIONS = [
  { label: "Mới nhất", value: "newest" },
  { label: "Giá tăng dần", value: "price_asc" },
  { label: "Giá giảm dần", value: "price_desc" },
  { label: "Bán chạy", value: "best_seller" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function ProductList() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "Tất cả" || p.series === activeCategory || true;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.series ?? "").toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-5 py-6">
      {/* Page header */}
      <div className="mb-5">
        <h1 className="text-[20px] font-medium text-[#6b4226]">Sản phẩm</h1>
        <p className="text-[12px] text-[#7a5c42] mt-1">{filtered.length} sản phẩm</p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        {/* Search */}
        <div className="flex items-center gap-2 bg-white border border-[#e8d8c8] rounded-xl px-3 py-2 flex-1 min-w-[200px]">
          <Search size={14} className="text-[#b08060] shrink-0" />
          <input
            type="text"
            placeholder="Tìm sản phẩm, thương hiệu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="text-[12px] text-[#3d2b1a] outline-none w-full bg-transparent placeholder:text-[#b08060]"
          />
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 bg-white border border-[#e8d8c8] rounded-xl px-3 py-2">
          <SlidersHorizontal size={14} className="text-[#b08060]" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="text-[12px] text-[#3d2b1a] outline-none bg-transparent cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 flex-wrap mb-5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-[12px] font-medium border transition-colors ${
              activeCategory === cat
                ? "bg-[#6b4226] text-white border-[#6b4226]"
                : "bg-white text-[#7a5c42] border-[#e8d8c8] hover:border-[#c8956c]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-3 gap-3">
          {filtered.map((product) => (
            <CustomCard
              key={product.id}
              product={product}
              onClick={(p) => console.log("click", p.id)}
              onAddToCart={(p) => console.log("add to cart", p.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-[#b08060] text-[13px]">
          Không tìm thấy sản phẩm nào.
        </div>
      )}
    </div>
  );
}
