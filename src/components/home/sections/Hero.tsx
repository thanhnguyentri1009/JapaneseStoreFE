"use client";

import Link from "next/link";
import { routes } from "@/routes/Routers";

const BRANDS = [
  { label: "Ohuhu", bg: "#fdecea", color: "#a32d2d" },
  { label: "Copic", bg: "#e8f0e8", color: "#3b6d11" },
  { label: "Sakura", bg: "#faeeda", color: "#854f0b" },
  { label: "Kuretake", bg: "#eeedfe", color: "#3c3489" },
  { label: "Muse", bg: "#f0dcc8", color: "#6b4226" },
  { label: "Pentel", bg: "#e1f5ee", color: "#085041" },
];

export default function Hero() {
  return (
    <div className="bg-[#f5ede0] px-5 py-7 flex gap-5 items-center">
      <div className="flex-1">
        <div className="text-[13px] tracking-[3px] uppercase text-[#c8956c] mb-2">
          ✦ authentic japanese art supplies
        </div>
        <h1 className="text-[30px] font-medium text-[#6b4226] leading-snug mb-2">
          Your destination for<br />Japanese art supplies
        </h1>
        <p className="text-[15px] text-[#7a5c42] leading-relaxed mb-4">
          Over 500 products from Ohuhu, Copic, Sakura,<br />
          Kuretake — imported directly at the best prices.
        </p>
        <div className="flex gap-2 flex-wrap">
          <Link
            href={routes.PRODUCTS}
            className="px-[28px] py-[13px] bg-[#6b4226] text-white rounded-full text-[15px] font-medium hover:bg-[#9b6b45] transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </div>

      <div className="w-[250px] bg-white rounded-2xl border border-[#f0dcc8] p-4 shrink-0">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {BRANDS.map((b) => (
            <span
              key={b.label}
              className="px-[13px] py-1 rounded-xl text-[13px] font-medium"
              style={{ background: b.bg, color: b.color }}
            >
              {b.label}
            </span>
          ))}
        </div>
        <div className="flex justify-between">
          {[
            { num: "500+", lbl: "products" },
            { num: "12k+", lbl: "orders" },
            { num: "4.9★", lbl: "rating" },
          ].map((s) => (
            <div key={s.lbl} className="text-center">
              <div className="text-[20px] font-medium text-[#6b4226]">{s.num}</div>
              <div className="text-[13px] text-[#b08060]">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
