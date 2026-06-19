'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Heart, ShoppingBag, User } from 'lucide-react';
import Link from 'next/link';
import { routes } from '@/routes/Routers';
import profileService from '@/services/profileService';
import { useCartStore } from '@/store/cartStore';
import CartDrawer from '@/components/cart/CartDrawer';

const NAV_LINKS = [
  { label: 'Home', href: routes.HOME },
  { label: 'Product', href: routes.PRODUCTS },
  // { label: 'About', href: routes.ABOUT },
];

export default function Header() {
  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: () => profileService.getProfile().then((res) => res.data),
    retry: false,
  });

  const username = profile?.fullName ?? null;
  const totalItems = useCartStore((s) => s.totalItems);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <header className="bg-white border-b border-[#e8d8c8] h-[65px] px-5 flex items-center gap-0 sticky top-0 z-50">
      <Link href={routes.HOME} className="text-[19px] font-medium text-[#6b4226] mr-6 whitespace-nowrap">
        họa cụ <span className="text-[#c8956c]">nội địa nhật</span>
      </Link>

      <nav className="flex flex-1">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-3 h-[65px] flex items-center text-[15px] text-[#7a5c42] border-b-2 border-transparent hover:text-[#6b4226] hover:border-[#c8956c] transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-2 ml-auto">
        <button
          onClick={() => setCartOpen(true)}
          className="w-9 h-9 rounded-full bg-[#f5ede0] flex items-center justify-center text-[#9b6b45] relative cursor-pointer"
        >
          <ShoppingBag size={20} />
          <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-[#c8956c] rounded-full text-[11px] text-white flex items-center justify-center font-medium">
            {totalItems > 99 ? '99+' : totalItems}
          </span>
        </button>
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
        <button className="w-9 h-9 rounded-full bg-[#f5ede0] flex items-center justify-center text-[#9b6b45]">
          <Heart size={20} />
        </button>
        {username ? (
          <Link
            href={routes.PROFILE}
            className="flex items-center gap-1.5 px-[18px] py-[8px] rounded-full text-[15px] text-[#6b4226] border border-[#c8956c] hover:bg-[#f5ede0] transition-colors"
          >
            <User size={16} />
            {username}
          </Link>
        ) : (
          <>
            <Link
              href={routes.LOGIN}
              className="px-[18px] py-[8px] rounded-full text-[15px] text-[#6b4226] border border-[#c8956c] hover:bg-[#f5ede0] transition-colors"
            >
              Login
            </Link>
            <Link
              href={routes.REGISTER}
              className="px-[18px] py-[8px] rounded-full text-[15px] text-white bg-[#6b4226] hover:bg-[#9b6b45] transition-colors"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
