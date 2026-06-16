import { Package, Truck, Headphones, RefreshCw } from "lucide-react";

const TRUST_ITEMS = [
  { icon: Package, title: "Authentic Products", sub: "Imported directly from Japan" },
  { icon: Truck, title: "Fast Delivery", sub: "Nationwide 2–4 days" },
  { icon: Headphones, title: "Free Consultation", sub: "Support 9am–9pm daily" },
  { icon: RefreshCw, title: "Easy Returns", sub: "Within 7 days" },
];

export default function TrustSection() {
  return (
    <div className="grid grid-cols-4 gap-2 px-5 py-5">
      {TRUST_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="bg-white border border-[#e8d8c8] rounded-xl p-3 text-center"
          >
            <Icon size={25} className="text-[#c8956c] mx-auto mb-[6px]" />
            <div className="text-[14px] font-medium text-[#3d2b1a]">{item.title}</div>
            <div className="text-[13px] text-[#b08060] mt-0.5 leading-snug">{item.sub}</div>
          </div>
        );
      })}
    </div>
  );
}
