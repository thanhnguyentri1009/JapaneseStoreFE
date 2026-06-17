'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { routes } from '@/routes/Routers';
import orderService from '@/services/orderService';
import { toast } from 'sonner';
import type { PaymentMethod } from '@/types/order';
import { ShoppingBag, Truck, CreditCard, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

const PAYMENT_METHODS: { value: PaymentMethod; label: string; description: string }[] = [
  { value: 'COD', label: 'Cash on Delivery', description: 'Pay when you receive your order' },
  { value: 'BANK_TRANSFER', label: 'Bank Transfer', description: 'Transfer before delivery' },
];

export default function Checkout() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCartStore();

  const [form, setForm] = useState({ fullName: '', phone: '', address: '', note: '' });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
  const [loading, setLoading] = useState(false);

  const shippingFee = totalPrice >= 500000 ? 0 : 30000;
  const grandTotal = totalPrice + shippingFee;

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handlePlaceOrder() {
    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setLoading(true);
    try {
      const orderRes = await orderService.createOrder({ note: form.note || undefined });
      const order = orderRes.data;

      await orderService.createOrderItemsBulk({
        orderId: order.id,
        items: items.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
          nibType: i.nibType,
        })),
      });

      await orderService.createPayment({
        orderId: order.id,
        method: paymentMethod,
        amount: grandTotal,
      });

      clearCart();
      toast.success('Order placed successfully!');
      router.push(routes.ORDERS);
    } catch {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center">
        <div className="w-16 h-16 rounded-full bg-[#f5ece4] flex items-center justify-center">
          <ShoppingBag size={28} className="text-[#c8956c]" />
        </div>
        <p className="text-[18px] font-medium text-[#3d2b1a]">Your cart is empty</p>
        <Link
          href={routes.PRODUCTS}
          className="text-[15px] text-[#6b4226] underline underline-offset-4 hover:text-[#5a3720]"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1100px] mx-auto px-4 py-10">
      {/* Back */}
      <Link
        href={routes.PRODUCTS}
        className="inline-flex items-center gap-1.5 text-[14px] text-[#9b6b45] hover:text-[#6b4226] mb-8 transition-colors"
      >
        <ChevronLeft size={16} />
        Continue shopping
      </Link>

      <h1 className="text-[26px] font-bold text-[#3d2b1a] mb-8">Checkout</h1>

      <div className="flex gap-8 items-start">
        {/* Left — shipping + payment */}
        <div className="flex-1 flex flex-col gap-6">

          {/* Shipping info */}
          <section className="bg-white border border-[#e8d8c8] rounded-2xl p-7">
            <div className="flex items-center gap-2 mb-5">
              <Truck size={18} className="text-[#6b4226]" />
              <h2 className="text-[16px] font-semibold text-[#3d2b1a]">Shipping Information</h2>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex gap-4">
                <div className="flex-1 flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-[#7a5c42]">
                    Full Name <span className="text-[#c0392b]">*</span>
                  </label>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Nguyen Van A"
                    className="h-11 px-4 rounded-xl border border-[#e8d8c8] text-[15px] text-[#3d2b1a] placeholder:text-[#c8b09a] focus:outline-none focus:border-[#9b6b45] transition-colors"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-1.5">
                  <label className="text-[13px] font-medium text-[#7a5c42]">
                    Phone <span className="text-[#c0392b]">*</span>
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="0901 234 567"
                    className="h-11 px-4 rounded-xl border border-[#e8d8c8] text-[15px] text-[#3d2b1a] placeholder:text-[#c8b09a] focus:outline-none focus:border-[#9b6b45] transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-medium text-[#7a5c42]">
                  Address <span className="text-[#c0392b]">*</span>
                </label>
                <input
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="123 Le Loi, District 1, Ho Chi Minh City"
                  className="h-11 px-4 rounded-xl border border-[#e8d8c8] text-[15px] text-[#3d2b1a] placeholder:text-[#c8b09a] focus:outline-none focus:border-[#9b6b45] transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-medium text-[#7a5c42]">Note (optional)</label>
                <textarea
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                  rows={2}
                  placeholder="Leave a note for the seller..."
                  className="px-4 py-3 rounded-xl border border-[#e8d8c8] text-[15px] text-[#3d2b1a] placeholder:text-[#c8b09a] focus:outline-none focus:border-[#9b6b45] transition-colors resize-none"
                />
              </div>
            </div>
          </section>

          {/* Payment method */}
          <section className="bg-white border border-[#e8d8c8] rounded-2xl p-7">
            <div className="flex items-center gap-2 mb-5">
              <CreditCard size={18} className="text-[#6b4226]" />
              <h2 className="text-[16px] font-semibold text-[#3d2b1a]">Payment Method</h2>
            </div>

            <div className="flex flex-col gap-3">
              {PAYMENT_METHODS.map((m) => (
                <button
                  key={m.value}
                  onClick={() => setPaymentMethod(m.value)}
                  className={cn(
                    'flex items-start gap-4 p-4 rounded-xl border text-left transition-colors cursor-pointer',
                    paymentMethod === m.value
                      ? 'border-[#9b6b45] bg-[#fdf6f0]'
                      : 'border-[#e8d8c8] hover:border-[#c8956c]'
                  )}
                >
                  <div
                    className={cn(
                      'w-5 h-5 rounded-full border-2 shrink-0 mt-0.5 flex items-center justify-center',
                      paymentMethod === m.value ? 'border-[#9b6b45]' : 'border-[#c8b09a]'
                    )}
                  >
                    {paymentMethod === m.value && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#9b6b45]" />
                    )}
                  </div>
                  <div>
                    <p className="text-[15px] font-medium text-[#3d2b1a]">{m.label}</p>
                    <p className="text-[13px] text-[#9b6b45] mt-0.5">{m.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right — order summary */}
        <div className="w-[360px] shrink-0 flex flex-col gap-4">
          <section className="bg-white border border-[#e8d8c8] rounded-2xl p-6">
            <h2 className="text-[16px] font-semibold text-[#3d2b1a] mb-4">
              Order Summary
              <span className="ml-2 text-[13px] font-normal text-[#9b6b45]">
                ({items.length} item{items.length > 1 ? 's' : ''})
              </span>
            </h2>

            <ul className="space-y-3 mb-5">
              {items.map((item) => {
                const key = item.nibType ? `${item.product.id}__${item.nibType}` : item.product.id;
                const price = item.product.discount
                  ? item.product.price - item.product.discount
                  : item.product.price;
                return (
                  <li key={key} className="flex gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-[22px] shrink-0"
                      style={{ background: item.product.imageBg ?? '#fff8ee' }}
                    >
                      {item.product.image ?? '🎨'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] font-medium text-[#3d2b1a] line-clamp-1">
                        {item.product.name}
                      </p>
                      {item.nibType && (
                        <p className="text-[12px] text-[#9b6b45]">{item.nibType}</p>
                      )}
                      <p className="text-[13px] text-[#7a5c42]">x{item.quantity}</p>
                    </div>
                    <p className="text-[14px] font-semibold text-[#6b4226] shrink-0">
                      {formatPrice(price * item.quantity)}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-[#e8d8c8] pt-4 flex flex-col gap-2">
              <div className="flex justify-between text-[14px] text-[#7a5c42]">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-[14px] text-[#7a5c42]">
                <span>Shipping</span>
                <span className={shippingFee === 0 ? 'text-[#27ae60] font-medium' : ''}>
                  {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
                </span>
              </div>
              {shippingFee > 0 && (
                <p className="text-[12px] text-[#b08060]">
                  Free shipping on orders over {formatPrice(500000)}
                </p>
              )}
              <div className="flex justify-between text-[18px] font-bold text-[#3d2b1a] mt-2 pt-2 border-t border-[#e8d8c8]">
                <span>Total</span>
                <span className="text-[#6b4226]">{formatPrice(grandTotal)}</span>
              </div>
            </div>
          </section>

          <button
            onClick={handlePlaceOrder}
            disabled={loading}
            className="w-full h-[52px] rounded-xl bg-[#6b4226] text-white text-[17px] font-semibold hover:bg-[#5a3720] disabled:bg-[#b08060] disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {loading ? 'Placing order...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
}
