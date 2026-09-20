'use client';

import type { CustomCardProduct } from '@/common/components/CustomCard';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { cn, formatPrice, resolveImageUrl } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { Check, Minus, Package, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

const NIB_OPTIONS = ['Brush & Chisel', 'Brush & Fine'] as const;
type NibOption = (typeof NIB_OPTIONS)[number];

interface ProductDetailModalProps {
  product: CustomCardProduct | null;
  open: boolean;
  onClose: () => void;
  onAddToCart?: (product: CustomCardProduct, quantity: number, nibType?: NibOption) => void;
}

export default function ProductDetailModal({ product, open, onClose, onAddToCart }: ProductDetailModalProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [quantity, setQuantity] = useState(1);
  const [selectedNib, setSelectedNib] = useState<NibOption>('Brush & Chisel');

  useEffect(() => {
    if (open) {
      setQuantity(1);
      setSelectedNib('Brush & Chisel');
    }
  }, [open, product?.id]);

  if (!product) return null;

  const isOhuhu = product.brand?.toLowerCase() === 'ohuhu' || product.series?.toLowerCase() === 'ohuhu';
  const isImageUrl = !!product.image && /^(https?:\/\/|\/)/.test(product.image);

  const finalPrice = product.discount ? product.price - product.discount : product.price;
  const isOutOfStock = product.stock === 0;

  function handleAddToCart() {
    if (!product) return;
    try {
      const nib = isOhuhu ? selectedNib : undefined;
      addItem(product, quantity, nib);
      onAddToCart?.(product, quantity, nib);
      toast.success(`Added to cart`, {
        description: nib ? `${product.name} — ${nib}` : product.name,
      });
      onClose();
    } catch {
      toast.error('Could not add to cart', {
        description: 'Please try again.',
      });
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent showCloseButton={false} className="w-[95vw] max-w-[1000px] p-0">
        <div className="flex flex-col overflow-hidden rounded-lg">
          {/* Top row: image (50%) + name/price (50%) */}
          <div className="flex flex-row relative">
            {/* Close button */}
            <DialogClose className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-colors cursor-pointer">
              <X size={18} className="text-[#3d2b1a]" />
            </DialogClose>

            {/* Left — image */}
            <div
              className="w-1/2 flex items-center justify-center text-[100px] relative min-h-[260px] overflow-hidden"
              style={{ background: product.imageBg ?? '#fff8ee' }}
            >
              {isImageUrl ? (
                <img
                  src={resolveImageUrl(product.image)}
                  alt={product.name}
                  className="h-full w-full object-cover absolute inset-0"
                />
              ) : (
                <span>{product.image ?? '🎨'}</span>
              )}
              {product.discount && (
                <div className="absolute top-4 left-4 bg-[#c0392b] text-white text-[13px] font-bold px-3 py-1 rounded-full">
                  -{formatPrice(product.discount)}
                </div>
              )}
            </div>

            {/* Right — name + price + tags + stock */}
            <div className="w-1/2 flex flex-col justify-center p-7 gap-3">
              {/* Brand + series */}
              <div className="flex flex-col gap-1">
                {product.brand && (
                  <span className="text-[12px] font-bold tracking-widest uppercase text-white bg-[#6b4226] px-3 py-0.5 rounded-full w-fit">
                    {product.brand}
                  </span>
                )}
                {product.series && (
                  <span className="text-[12px] tracking-wider uppercase text-[#b08060]">{product.series}</span>
                )}
              </div>

              <DialogTitle className="text-[20px] font-semibold text-[#3d2b1a] leading-snug">
                {product.name}
              </DialogTitle>

              {/* Price */}
              <div className="flex flex-col gap-0.5">
                {product.discount && (
                  <span className="text-[15px] text-[#b08060] line-through">{formatPrice(product.price)}</span>
                )}
                <span className="text-[28px] font-bold text-[#6b4226]">{formatPrice(finalPrice)}</span>
              </div>

              {/* Type info tags */}
              {(product.inkType || product.nibType || product.colorCount) && (
                <div className="flex flex-wrap gap-2">
                  {product.inkType && (
                    <span className="text-[12px] px-3 py-1 rounded-full bg-[#f5ece4] text-[#6b4226] font-medium">
                      {product.inkType}
                    </span>
                  )}
                  {product.nibType && (
                    <span className="text-[12px] px-3 py-1 rounded-full bg-[#f5ece4] text-[#6b4226] font-medium">
                      {product.nibType}
                    </span>
                  )}
                  {product.colorCount && (
                    <span className="text-[12px] px-3 py-1 rounded-full bg-[#f5ece4] text-[#6b4226] font-medium">
                      {product.colorCount} Colors
                    </span>
                  )}
                </div>
              )}

              {/* Stock */}
              <div className="flex items-center gap-2">
                <Package size={16} className={isOutOfStock ? 'text-[#c0392b]' : 'text-[#27ae60]'} />
                <span className={cn('text-[14px] font-medium', isOutOfStock ? 'text-[#c0392b]' : 'text-[#27ae60]')}>
                  {isOutOfStock ? 'Out of stock' : `${product.stock} in stock`}
                </span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#e8d8c8] mx-6" />

          {/* Bottom — description + features + nib + add to cart */}
          <div className="flex flex-col gap-4 p-7">
            {/* Description */}
            {product.description && <p className="text-[15px] text-[#7a5c42] leading-relaxed">{product.description}</p>}

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[14px] text-[#3d2b1a]">
                    <Check size={14} className="text-[#6b4226] mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            {/* Nib type selector (Ohuhu only) */}
            {isOhuhu && (
              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#7a5c42] mb-2">Nib Type</p>
                <div className="flex gap-2">
                  {NIB_OPTIONS.map((nib) => (
                    <button
                      key={nib}
                      onClick={() => setSelectedNib(nib)}
                      className={cn(
                        'flex-1 py-2.5 px-4 rounded-xl border text-[14px] font-medium transition-colors cursor-pointer',
                        selectedNib === nib
                          ? 'bg-[#9b6b45] text-white border-[#9b6b45]'
                          : 'bg-white text-[#7a5c42] border-[#e8d8c8] hover:border-[#c8956c]'
                      )}
                    >
                      {nib}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#e8d8c8] rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="w-11 h-11 flex items-center justify-center text-[#6b4226] hover:bg-[#f5ece4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center text-[17px] font-semibold text-[#3d2b1a]">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                  className="w-11 h-11 flex items-center justify-center text-[#6b4226] hover:bg-[#f5ece4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                disabled={isOutOfStock}
                onClick={handleAddToCart}
                className="flex-1 h-11 rounded-xl bg-[#6b4226] text-white text-[16px] font-semibold hover:bg-[#5a3720] disabled:bg-[#b08060] disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
