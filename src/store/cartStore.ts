import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CustomCardProduct } from '@/common/components/CustomCard';
import type { CartItem } from '@/types/cart';

interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (product: CustomCardProduct, quantity: number, nibType?: string) => void;
  removeItem: (productId: string, nibType?: string) => void;
  updateQuantity: (productId: string, quantity: number, nibType?: string) => void;
  clearCart: () => void;
}

function itemKey(productId: string, nibType?: string) {
  return nibType ? `${productId}__${nibType}` : productId;
}

function computeTotals(items: CartItem[]) {
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => {
    const price = i.product.discount ? i.product.price - i.product.discount : i.product.price;
    return sum + price * i.quantity;
  }, 0);
  return { totalItems, totalPrice };
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,

      addItem: (product, quantity, nibType) =>
        set((state) => {
          const key = itemKey(product.id, nibType);
          const exists = state.items.find((i) => itemKey(i.product.id, i.nibType) === key);
          const items = exists
            ? state.items.map((i) =>
                itemKey(i.product.id, i.nibType) === key
                  ? { ...i, quantity: Math.min(i.product.stock, i.quantity + quantity) }
                  : i
              )
            : [...state.items, { product, quantity, nibType }];
          return { items, ...computeTotals(items) };
        }),

      removeItem: (productId, nibType) =>
        set((state) => {
          const key = itemKey(productId, nibType);
          const items = state.items.filter((i) => itemKey(i.product.id, i.nibType) !== key);
          return { items, ...computeTotals(items) };
        }),

      updateQuantity: (productId, quantity, nibType) =>
        set((state) => {
          const key = itemKey(productId, nibType);
          const items =
            quantity <= 0
              ? state.items.filter((i) => itemKey(i.product.id, i.nibType) !== key)
              : state.items.map((i) =>
                  itemKey(i.product.id, i.nibType) === key ? { ...i, quantity } : i
                );
          return { items, ...computeTotals(items) };
        }),

      clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0 }),
    }),
    { name: 'cart-storage' }
  )
);
