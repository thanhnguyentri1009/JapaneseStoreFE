"use client";

import { Minus, Plus, Trash2, ShoppingBag, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { routes } from "@/routes/Routers";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
  DrawerFooter,
} from "@/components/ui/drawer";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, totalItems, totalPrice, updateQuantity, removeItem } = useCartStore();
  const router = useRouter();

  return (
    <Drawer open={open} onOpenChange={(o) => !o && onClose()} direction="right">
      <DrawerContent className="w-[420px] flex flex-col">
        {/* Header */}
        <DrawerHeader className="flex-row items-center justify-between border-b border-[#e8d8c8] px-6 py-5">
          <DrawerTitle className="text-[18px] font-semibold text-[#3d2b1a]">
            Cart
            {totalItems > 0 && (
              <span className="ml-2 text-[14px] font-normal text-[#9b6b45]">
                ({totalItems} item{totalItems > 1 ? "s" : ""})
              </span>
            )}
          </DrawerTitle>
          <DrawerClose
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#f5ece4] hover:bg-[#e8d8c8] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={16} className="text-[#6b4226]" />
            <span className="sr-only">Close</span>
          </DrawerClose>
        </DrawerHeader>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-20">
              <div className="w-16 h-16 rounded-full bg-[#f5ece4] flex items-center justify-center">
                <ShoppingBag size={28} className="text-[#c8956c]" />
              </div>
              <p className="text-[16px] text-[#7a5c42]">Your cart is empty</p>
              <p className="text-[14px] text-[#b08060]">Add some products to get started</p>
            </div>
          ) : (
            <ul className="space-y-1">
              {items.map((item) => {
                const key = item.nibType ? `${item.product.id}__${item.nibType}` : item.product.id;
                const price = item.product.discount
                  ? item.product.price - item.product.discount
                  : item.product.price;

                return (
                  <li key={key} className="flex gap-4 py-4 border-b border-[#f0e4d8]">
                    <div
                      className="w-[72px] h-[72px] rounded-xl flex items-center justify-center text-[32px] shrink-0"
                      style={{ background: item.product.imageBg ?? "#fff8ee" }}
                    >
                      {item.product.image ?? "🎨"}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[15px] font-medium text-[#3d2b1a] leading-snug line-clamp-2">
                        {item.product.name}
                      </p>
                      {item.nibType && (
                        <p className="text-[13px] text-[#9b6b45] mt-0.5">{item.nibType}</p>
                      )}
                      <p className="text-[15px] font-semibold text-[#6b4226] mt-1">
                        {formatPrice(price * item.quantity)}
                      </p>

                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center border border-[#e8d8c8] rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.nibType)}
                            disabled={item.quantity <= 1}
                            className="w-8 h-8 flex items-center justify-center text-[#6b4226] hover:bg-[#f5ece4] disabled:opacity-40 transition-colors cursor-pointer"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-[14px] font-semibold text-[#3d2b1a]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.nibType)}
                            disabled={item.quantity >= item.product.stock}
                            className="w-8 h-8 flex items-center justify-center text-[#6b4226] hover:bg-[#f5ece4] disabled:opacity-40 transition-colors cursor-pointer"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id, item.nibType)}
                          className="w-8 h-8 flex items-center justify-center text-[#c0392b] hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <DrawerFooter className="border-t border-[#e8d8c8] px-6 py-5 gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[16px] text-[#7a5c42]">Total</span>
              <span className="text-[22px] font-bold text-[#6b4226]">{formatPrice(totalPrice)}</span>
            </div>
            <button
              onClick={() => { onClose(); router.push(routes.CHECKOUT); }}
              className="w-full h-[50px] rounded-xl bg-[#6b4226] text-white text-[17px] font-semibold hover:bg-[#5a3720] transition-colors cursor-pointer"
            >
              Checkout
            </button>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
}
