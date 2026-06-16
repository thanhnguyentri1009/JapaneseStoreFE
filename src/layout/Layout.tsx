'use client';

import Link from 'next/link';
import Header from './Header';

function Footer() {
  return (
    <footer className="bg-[#6b4226] text-white mt-auto">
      <div className="max-w-6xl mx-auto px-5 py-10 grid grid-cols-4 gap-8">
        <div>
          <div className="text-[19px] font-medium mb-3">
            họa cụ <span className="text-[#c8956c]">nội địa nhật</span>
          </div>
          <p className="text-[15px] text-white/60 leading-relaxed">
            Over 500 products from Ohuhu, Copic, Sakura, Kuretake — imported directly from Japan at the best prices.
          </p>
        </div>
        <div>
          <div className="text-[15px] font-semibold uppercase tracking-wider text-white/60 mb-3">Category</div>
          <ul className="space-y-2 text-[15px] text-white/80">
            <li>
              <Link href="/products?category=marker" className="hover:text-white transition-colors">
                Marker
              </Link>
            </li>
            <li>
              <Link href="/products?category=pens-ink" className="hover:text-white transition-colors">
                Pens & Ink
              </Link>
            </li>
            <li>
              <Link href="/products?category=watercolor" className="hover:text-white transition-colors">
                Watercolor
              </Link>
            </li>
            <li>
              <Link href="/products?category=drawing-paper" className="hover:text-white transition-colors">
                Drawing Paper
              </Link>
            </li>
            <li>
              <Link href="/products?category=accessories" className="hover:text-white transition-colors">
                Accessories
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-[15px] font-semibold uppercase tracking-wider text-white/60 mb-3">Support</div>
          <ul className="space-y-2 text-[15px] text-white/80">
            <li>
              <Link href="/return-policy" className="hover:text-white transition-colors">
                Return Policy
              </Link>
            </li>
            <li>
              <Link href="/shipping-policy" className="hover:text-white transition-colors">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link href="/buying-guide" className="hover:text-white transition-colors">
                Buying Guide
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-[15px] font-semibold uppercase tracking-wider text-white/60 mb-3">Contact</div>
          <ul className="space-y-2 text-[15px] text-white/80">
            <li>📧 hello@hoacunoidianhat.vn</li>
            <li>📞 0901 234 567</li>
            <li>🕐 Support 9am–9pm daily</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-[14px] text-white/40">
        © 2026 Họa Cụ Nội Địa Nhật. All rights reserved.
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#fdf8f2]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
