export default function PromoBar() {
  return (
    <div className="mx-5 bg-[#6b4226] text-white rounded-xl px-5 py-4 flex items-center justify-between">
      <div>
        <div className="text-[18px] font-medium mb-1">
          15% off all Copic markers this month
        </div>
        <div className="text-[14px] text-white/65">
          Valid for orders from 500,000₫ · Expires 30/06/2026
        </div>
      </div>
      <button className="bg-[#e8c9a8] text-[#6b4226] px-4 py-2 rounded-full text-[15px] font-medium hover:bg-[#f0dcc8] transition-colors shrink-0">
        Use code COPIC15
      </button>
    </div>
  );
}
