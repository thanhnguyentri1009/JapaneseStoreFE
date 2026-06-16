"use client";

import { useState, useEffect } from "react";
import { Minus, Plus, Check, Package, X } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import type { CustomCardProduct } from "@/common/components/CustomCard";
import { useCartStore } from "@/store/cartStore";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogTitle,
} from "@/components/ui/dialog";

const NIB_OPTIONS = ["Brush & Chisel", "Brush & Fine"] as const;
type NibOption = (typeof NIB_OPTIONS)[number];

interface ProductDetailModalProps {
  product: CustomCardProduct | null;
  open: boolean;
  onClose: () => void;
  onAddToCart?: (product: CustomCardProduct, quantity: number, nibType?: NibOption) => void;
}

export default function ProductDetailModal({
  product,
  open,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [quantity, setQuantity] = useState(1);
  const [selectedNib, setSelectedNib] = useState<NibOption>("Brush & Chisel");

  useEffect(() => {
    if (open) {
      setQuantity(1);
      setSelectedNib("Brush & Chisel");
    }
  }, [open, product?.id]);

  if (!product) return null;

  const isOhuhu =
    product.brand?.toLowerCase() === "ohuhu" ||
    product.series?.toLowerCase() === "ohuhu";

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
      toast.error("Could not add to cart", {
        description: "Please try again.",
      });
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent showCloseButton={false} className="w-[95vw] max-w-[900px] p-0 overflow-hidden">
        <div className="flex min-h-[580px]">

          {/* Left — image */}
          <div
            className="w-[340px] shrink-0 flex items-center justify-center text-[120px] relative"
            style={{ background: product.imageBg ?? "#fff8ee" }}
          >
            <span>{product.image ?? "🎨"}</span>
            {product.discount && (
              <div className="absolute top-4 left-4 bg-[#c0392b] text-white text-[14px] font-bold px-3 py-1 rounded-full">
                -{formatPrice(product.discount)}
              </div>
            )}
          </div>

          {/* Right — info */}
          <div className="flex-1 flex flex-col p-8 overflow-y-auto max-h-[85vh] relative">

            <DialogClose className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-colors cursor-pointer">
              <X size={18} className="text-[#3d2b1a]" />
              <span className="sr-only">Close</span>
            </DialogClose>

            {/* Brand + series */}
            <div className="flex items-center gap-2 mb-3">
              {product.brand && (
                <span className="text-[13px] font-bold tracking-widest uppercase text-white bg-[#6b4226] px-3 py-0.5 rounded-full">
                  {product.brand}
                </span>
              )}
              {product.series && (
                <span className="text-[13px] tracking-wider uppercase text-[#b08060]">
                  {product.series}
                </span>
              )}
            </div>

            <DialogTitle className="text-[22px] font-semibold text-[#3d2b1a] leading-snug mb-4">
              {product.name}
            </DialogTitle>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-5">
              <span className="text-[30px] font-bold text-[#6b4226]">
                {formatPrice(finalPrice)}
              </span>
              {product.discount && (
                <span className="text-[19px] text-[#b08060] line-through">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            {/* Type info tags */}
            {(product.inkType || product.nibType || product.colorCount) && (
              <div className="flex flex-wrap gap-2 mb-5">
                {product.inkType && (
                  <span className="text-[13px] px-3 py-1 rounded-full bg-[#f5ece4] text-[#6b4226] font-medium">
                    {product.inkType}
                  </span>
                )}
                {product.nibType && (
                  <span className="text-[13px] px-3 py-1 rounded-full bg-[#f5ece4] text-[#6b4226] font-medium">
                    {product.nibType}
                  </span>
                )}
                {product.colorCount && (
                  <span className="text-[13px] px-3 py-1 rounded-full bg-[#f5ece4] text-[#6b4226] font-medium">
                    {product.colorCount} Colors
                  </span>
                )}
              </div>
            )}

            {/* Description */}
            {product.description && (
              <p className="text-[16px] text-[#7a5c42] leading-relaxed mb-5">
                {product.description}
              </p>
            )}

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <ul className="mb-5 space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[16px] text-[#3d2b1a]">
                    <Check size={16} className="text-[#6b4226] mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            {/* Nib type selector (Ohuhu only) */}
            {isOhuhu && (
              <div className="mb-5">
                <p className="text-[13px] font-bold uppercase tracking-wider text-[#7a5c42] mb-3">
                  Nib Type
                </p>
                <div className="flex gap-2">
                  {NIB_OPTIONS.map((nib) => (
                    <button
                      key={nib}
                      onClick={() => setSelectedNib(nib)}
                      className={cn(
                        "flex-1 py-3 px-4 rounded-xl border text-[16px] font-medium transition-colors cursor-pointer",
                        selectedNib === nib
                          ? "bg-[#9b6b45] text-white border-[#9b6b45]"
                          : "bg-white text-[#7a5c42] border-[#e8d8c8] hover:border-[#c8956c]"
                      )}
                    >
                      {nib}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock */}
            <div className="flex items-center gap-2 mb-5">
              <Package size={18} className={isOutOfStock ? "text-[#c0392b]" : "text-[#27ae60]"} />
              <span className={cn("text-[16px] font-medium", isOutOfStock ? "text-[#c0392b]" : "text-[#27ae60]")}>
                {isOutOfStock ? "Out of stock" : `${product.stock} in stock`}
              </span>
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-3 mt-auto">
              <div className="flex items-center border border-[#e8d8c8] rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="w-12 h-12 flex items-center justify-center text-[#6b4226] hover:bg-[#f5ece4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <Minus size={18} />
                </button>
                <span className="w-12 text-center text-[18px] font-semibold text-[#3d2b1a]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                  className="w-12 h-12 flex items-center justify-center text-[#6b4226] hover:bg-[#f5ece4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <Plus size={18} />
                </button>
              </div>

              <button
                disabled={isOutOfStock}
                onClick={handleAddToCart}
                className="flex-1 h-12 rounded-xl bg-[#6b4226] text-white text-[18px] font-semibold hover:bg-[#5a3720] disabled:bg-[#b08060] disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>

          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
