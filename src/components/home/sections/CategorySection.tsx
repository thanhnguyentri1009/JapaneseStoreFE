"use client";

import { useState } from "react";
import { Palette, Pen, Droplets, FileText, Wrench } from "lucide-react";
import Link from "next/link";
import { routes } from "@/routes/Routers";

const CATEGORIES = [
  { icon: Palette, name: "Marker", count: "180+" },
  { icon: Pen, name: "Pens & Ink", count: "90+" },
  { icon: Droplets, name: "Watercolor", count: "60+" },
  { icon: FileText, name: "Drawing Paper", count: "40+" },
  { icon: Wrench, name: "Accessories", count: "55+" },
];

export default function CategorySection() {
  const [active, setActive] = useState(0);

  return (
    <section className="px-5 py-5">
      <div className="flex justify-between items-baseline mb-[18px]">
        <h2 className="text-[20px] font-medium text-[#6b4226]">Product Categories</h2>
        <Link href={routes.PRODUCTS} className="text-[14px] text-[#c8956c]">
          View all →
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
              <Icon size={28} className="text-[#9b6b45] mx-auto mb-[6px]" />
              <div className="text-[14px] font-medium text-[#3d2b1a]">{cat.name}</div>
              <div className="text-[13px] text-[#b08060] mt-0.5">{cat.count}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
