import { Package, ChevronRight } from 'lucide-react';
import { Order } from '@/types/order';

const STATUS_STYLES: Record<string, { label: string; className: string }> = {
  PENDING: { label: 'Pending', className: 'bg-amber-100 text-amber-700' },
  CONFIRMED: { label: 'Confirmed', className: 'bg-blue-100 text-blue-700' },
  PROCESSING: { label: 'Processing', className: 'bg-purple-100 text-purple-700' },
  DELIVERED: { label: 'Delivered', className: 'bg-green-100 text-green-700' },
  CANCELLED: { label: 'Cancelled', className: 'bg-red-100 text-red-700' },
};

interface OrdersSectionProps {
  orders: Order[] | undefined;
  isLoading: boolean;
}

export default function OrdersSection({ orders, isLoading }: OrdersSectionProps) {
  return (
    <>
      <h2 className="text-lg font-semibold text-[#3d2b1a] mb-6">My Orders</h2>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-[#f5ede0] rounded-xl animate-pulse" />
          ))}
        </div>
      ) : !orders || orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Package size={40} className="text-[#c8956c] mb-3 opacity-50" />
          <p className="text-[15px] text-[#7a5c42] font-medium">No orders yet</p>
          <p className="text-[13px] text-[#c8a882] mt-1">Your orders will appear here once you place one.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const status = STATUS_STYLES[order.status] ?? {
              label: order.status,
              className: 'bg-gray-100 text-gray-600',
            };
            const date = new Date(order.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            });
            return (
              <div
                key={order.id}
                className="flex items-center justify-between px-5 py-4 border border-[#e8d8c8] rounded-xl hover:bg-[#fdf8f2] transition-colors"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-[13px] font-medium text-[#3d2b1a]">#{order.id.slice(0, 8).toUpperCase()}</span>
                  <span className="text-[12px] text-[#9b6b45]">{date}</span>
                  {order.note && <span className="text-[12px] text-[#c8a882] italic">{order.note}</span>}
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-[12px] font-medium px-3 py-1 rounded-full ${status.className}`}>
                    {status.label}
                  </span>
                  <ChevronRight size={16} className="text-[#c8956c]" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
