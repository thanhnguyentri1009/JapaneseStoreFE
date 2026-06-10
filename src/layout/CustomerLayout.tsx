"use client";

import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Trang chủ", href: "/" },
  { label: "Danh mục", href: "/danh-muc" },
  { label: "Thương hiệu", href: "/thuong-hieu" },
  { label: "Blog vẽ", href: "/blog" },
  { label: "Về chúng tôi", href: "/gioi-thieu" },
];

function Header() {
  return (
    <header className="bg-white border-b border-[#e8d8c8] h-[52px] px-5 flex items-center gap-0 sticky top-0 z-50">
      {/* Logo */}
      <Link href="/" className="text-[15px] font-medium text-[#6b4226] mr-6 whitespace-nowrap">
        họa cụ <span className="text-[#c8956c]">nội địa nhật</span>
      </Link>

      {/* Nav links */}
      <nav className="flex flex-1">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-3 h-[52px] flex items-center text-[12px] text-[#7a5c42] border-b-2 border-transparent hover:text-[#6b4226] hover:border-[#c8956c] transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-2 ml-auto">
        <button className="w-8 h-8 rounded-full bg-[#f5ede0] flex items-center justify-center text-[#9b6b45] relative">
          <ShoppingBag size={16} />
          <span className="absolute -top-0.5 -right-0.5 w-[14px] h-[14px] bg-[#c8956c] rounded-full text-[9px] text-white flex items-center justify-center font-medium">
            0
          </span>
        </button>
        <button className="w-8 h-8 rounded-full bg-[#f5ede0] flex items-center justify-center text-[#9b6b45]">
          <Heart size={16} />
        </button>
        <Link
          href="/dang-nhap"
          className="px-[14px] py-[6px] rounded-full text-[12px] text-[#6b4226] border border-[#c8956c] hover:bg-[#f5ede0] transition-colors"
        >
          Đăng nhập
        </Link>
        <Link
          href="/dang-ky"
          className="px-[14px] py-[6px] rounded-full text-[12px] text-white bg-[#6b4226] hover:bg-[#9b6b45] transition-colors"
        >
          Đăng ký
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#6b4226] text-white mt-auto">
      <div className="max-w-6xl mx-auto px-5 py-10 grid grid-cols-4 gap-8">
        <div>
          <div className="text-[15px] font-medium mb-3">
            họa cụ <span className="text-[#c8956c]">nội địa nhật</span>
          </div>
          <p className="text-[12px] text-white/60 leading-relaxed">
            Hơn 500 sản phẩm từ Ohuhu, Copic, Sakura, Kuretake — nhập trực tiếp từ Nhật, giá tốt nhất.
          </p>
        </div>
        <div>
          <div className="text-[12px] font-semibold uppercase tracking-wider text-white/60 mb-3">Danh mục</div>
          <ul className="space-y-2 text-[12px] text-white/80">
            <li><Link href="/danh-muc/marker" className="hover:text-white transition-colors">Marker</Link></li>
            <li><Link href="/danh-muc/but-muc" className="hover:text-white transition-colors">Bút & Mực</Link></li>
            <li><Link href="/danh-muc/mau-nuoc" className="hover:text-white transition-colors">Màu nước</Link></li>
            <li><Link href="/danh-muc/giay-ve" className="hover:text-white transition-colors">Giấy vẽ</Link></li>
            <li><Link href="/danh-muc/phu-kien" className="hover:text-white transition-colors">Phụ kiện</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-[12px] font-semibold uppercase tracking-wider text-white/60 mb-3">Hỗ trợ</div>
          <ul className="space-y-2 text-[12px] text-white/80">
            <li><Link href="/chinh-sach-doi-tra" className="hover:text-white transition-colors">Chính sách đổi trả</Link></li>
            <li><Link href="/chinh-sach-van-chuyen" className="hover:text-white transition-colors">Chính sách vận chuyển</Link></li>
            <li><Link href="/huong-dan-mua-hang" className="hover:text-white transition-colors">Hướng dẫn mua hàng</Link></li>
            <li><Link href="/lien-he" className="hover:text-white transition-colors">Liên hệ</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-[12px] font-semibold uppercase tracking-wider text-white/60 mb-3">Liên hệ</div>
          <ul className="space-y-2 text-[12px] text-white/80">
            <li>📧 hello@hoacunoidianhat.vn</li>
            <li>📞 0901 234 567</li>
            <li>🕐 Hỗ trợ 9h–21h hàng ngày</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-[11px] text-white/40">
        © 2026 Họa Cụ Nội Địa Nhật. All rights reserved.
      </div>
    </footer>
  );
}

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#fdf8f2]">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
