"use client";

import { useState } from "react";
import { Package, Truck, Headphones, RefreshCw, Palette, Pen, Droplets, FileText, Wrench } from "lucide-react";
import CustomCard, { type CustomCardProduct } from "@/common/CustomCard";
import { CUSTOMER_ROUTES } from "@/routes/Routers";
import Link from "next/link";

// ─── Mock data ───────────────────────────────────────────────────────────────

const BRANDS = [
  { label: "Ohuhu", bg: "#fdecea", color: "#a32d2d" },
  { label: "Copic", bg: "#e8f0e8", color: "#3b6d11" },
  { label: "Sakura", bg: "#faeeda", color: "#854f0b" },
  { label: "Kuretake", bg: "#eeedfe", color: "#3c3489" },
  { label: "Muse", bg: "#f0dcc8", color: "#6b4226" },
  { label: "Pentel", bg: "#e1f5ee", color: "#085041" },
];

const CATEGORIES = [
  { icon: Palette, name: "Marker", count: "180+" },
  { icon: Pen, name: "Bút & Mực", count: "90+" },
  { icon: Droplets, name: "Màu nước", count: "60+" },
  { icon: FileText, name: "Giấy vẽ", count: "40+" },
  { icon: Wrench, name: "Phụ kiện", count: "55+" },
];

const PRODUCTS: CustomCardProduct[] = [
  {
    id: "1",
    name: "Bộ marker 48 màu alcohol",
    series: "Ohuhu",
    price: 850000,
    discount: 170000,
    stock: 12,
    isActive: true,
    image: "🖊",
    imageBg: "#fff8ee",
  },
  {
    id: "2",
    name: "Bút pigma micron 6 size",
    series: "Sakura",
    price: 320000,
    stock: 8,
    isActive: true,
    image: "✒️",
    imageBg: "#f0f5ff",
  },
  {
    id: "3",
    name: "Màu nước zig clean color",
    series: "Kuretake",
    price: 890000,
    discount: 134000,
    stock: 5,
    isActive: true,
    image: "🎨",
    imageBg: "#f5fff0",
  },
  {
    id: "4",
    name: "Sketch marker set 12 màu",
    series: "Copic",
    price: 1250000,
    stock: 20,
    isActive: true,
    image: "🖋",
    imageBg: "#fdf5ee",
  },
  {
    id: "5",
    name: "Giấy vẽ màu nước A4 200gsm",
    series: "Muse",
    price: 145000,
    stock: 30,
    isActive: true,
    image: "📝",
    imageBg: "#eef5ff",
  },
  {
    id: "6",
    name: "Cọ lông sóc số 8 chính hãng",
    series: "Pentel",
    price: 210000,
    stock: 15,
    isActive: true,
    image: "🖌",
    imageBg: "#ffeef5",
  },
];

const TRUST_ITEMS = [
  { icon: Package, title: "Hàng chính hãng", sub: "Nhập trực tiếp từ Nhật" },
  { icon: Truck, title: "Giao hàng nhanh", sub: "Toàn quốc 2–4 ngày" },
  { icon: Headphones, title: "Tư vấn miễn phí", sub: "Hỗ trợ 9h–21h hàng ngày" },
  { icon: RefreshCw, title: "Đổi trả dễ dàng", sub: "Trong vòng 7 ngày" },
];

// ─── Sections ────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <div className="bg-[#f5ede0] px-5 py-7 flex gap-5 items-center">
      <div className="flex-1">
        <div className="text-[10px] tracking-[2px] uppercase text-[#c8956c] mb-2">
          ✦ họa cụ nhật bản chính hãng
        </div>
        <h1 className="text-[24px] font-medium text-[#6b4226] leading-snug mb-2">
          Nơi hội tụ<br />họa cụ nội địa Nhật
        </h1>
        <p className="text-[12px] text-[#7a5c42] leading-relaxed mb-4">
          Hơn 500 sản phẩm từ Ohuhu, Copic, Sakura,<br />
          Kuretake — nhập trực tiếp, giá tốt nhất.
        </p>
        <div className="flex gap-2 flex-wrap">
          <Link
            href={CUSTOMER_ROUTES.CATEGORY}
            className="px-[22px] py-[10px] bg-[#6b4226] text-white rounded-full text-[12px] font-medium hover:bg-[#9b6b45] transition-colors"
          >
            Mua ngay
          </Link>
          <button className="px-[22px] py-[10px] bg-transparent text-[#6b4226] border border-[#c8956c] rounded-full text-[12px] hover:bg-[#f0dcc8] transition-colors">
            Xem bộ sưu tập
          </button>
        </div>
      </div>

      <div className="w-[200px] bg-white rounded-2xl border border-[#f0dcc8] p-4 shrink-0">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {BRANDS.map((b) => (
            <span
              key={b.label}
              className="px-[10px] py-1 rounded-xl text-[10px] font-medium"
              style={{ background: b.bg, color: b.color }}
            >
              {b.label}
            </span>
          ))}
        </div>
        <div className="flex justify-between">
          {[
            { num: "500+", lbl: "sản phẩm" },
            { num: "12k+", lbl: "đơn hàng" },
            { num: "4.9★", lbl: "đánh giá" },
          ].map((s) => (
            <div key={s.lbl} className="text-center">
              <div className="text-[16px] font-medium text-[#6b4226]">{s.num}</div>
              <div className="text-[10px] text-[#b08060]">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CategorySection() {
  const [active, setActive] = useState(0);

  return (
    <section className="px-5 py-5">
      <div className="flex justify-between items-baseline mb-[14px]">
        <h2 className="text-[16px] font-medium text-[#6b4226]">Danh mục sản phẩm</h2>
        <Link href={CUSTOMER_ROUTES.CATEGORY} className="text-[11px] text-[#c8956c]">
          Xem tất cả →
        </Link>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {CATEGORIES.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.name}
              onClick={() => setActive(i)}
              className={`bg-white border rounded-xl px-2 py-3 text-center cursor-pointer transition-colors ${
                active === i
                  ? "border-[#c8956c] bg-[#f0dcc8]"
                  : "border-[#e8d8c8] hover:border-[#c8956c]"
              }`}
            >
              <Icon size={22} className="text-[#9b6b45] mx-auto mb-[5px]" />
              <div className="text-[11px] font-medium text-[#3d2b1a]">{cat.name}</div>
              <div className="text-[10px] text-[#b08060] mt-0.5">{cat.count}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function BestSellers() {
  return (
    <section className="px-5 pb-5">
      <div className="flex justify-between items-baseline mb-[14px]">
        <h2 className="text-[16px] font-medium text-[#6b4226]">Bán chạy tuần này</h2>
        <Link href={CUSTOMER_ROUTES.CATEGORY} className="text-[11px] text-[#c8956c]">
          Xem thêm →
        </Link>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {PRODUCTS.map((product) => (
          <CustomCard
            key={product.id}
            product={product}
            onClick={(p) => console.log("click", p.id)}
            onAddToCart={(p) => console.log("add to cart", p.id)}
          />
        ))}
      </div>
    </section>
  );
}

function PromoBar() {
  return (
    <div className="mx-5 bg-[#6b4226] text-white rounded-xl px-5 py-4 flex items-center justify-between">
      <div>
        <div className="text-[14px] font-medium mb-1">
          Giảm 15% toàn bộ marker Copic tháng này
        </div>
        <div className="text-[11px] text-white/65">
          Áp dụng cho đơn từ 500.000₫ · Hết hạn 30/06/2026
        </div>
      </div>
      <button className="bg-[#e8c9a8] text-[#6b4226] px-4 py-2 rounded-full text-[12px] font-medium hover:bg-[#f0dcc8] transition-colors shrink-0">
        Dùng mã COPIC15
      </button>
    </div>
  );
}

function TrustSection() {
  return (
    <div className="grid grid-cols-4 gap-2 px-5 py-5">
      {TRUST_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="bg-white border border-[#e8d8c8] rounded-xl p-3 text-center"
          >
            <Icon size={20} className="text-[#c8956c] mx-auto mb-[5px]" />
            <div className="text-[11px] font-medium text-[#3d2b1a]">{item.title}</div>
            <div className="text-[10px] text-[#b08060] mt-0.5 leading-snug">{item.sub}</div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Hero />
      <CategorySection />
      <BestSellers />
      <PromoBar />
      <TrustSection />
    </>
  );
}
