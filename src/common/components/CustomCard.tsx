import { cn, formatPrice, resolveImageUrl } from '@/lib/utils';

export interface CustomCardProduct {
  id: string;
  name: string;
  brand?: string;
  series?: string;
  nibType?: string;
  inkType?: string;
  colorCount?: number;
  price: number;
  discount?: number;
  stock: number;
  isActive: boolean;
  description?: string;
  features?: string[];
  // `image` is either a real BE image URL/path, or (for mock data) a placeholder emoji.
  image?: string;
  imageBg?: string;
}

const isImageUrl = (value?: string): boolean => !!value && /^(https?:\/\/|\/)/.test(value);

interface CustomCardProps {
  product: CustomCardProduct;
  onAddToCart?: (product: CustomCardProduct) => void;
  onClick?: (product: CustomCardProduct) => void;
  className?: string;
}

export default function CustomCard({ product, onAddToCart, onClick, className }: CustomCardProps) {
  const { name, series, price, discount, stock, image, imageBg } = product;

  const finalPrice = discount ? price - discount : price;
  const isOutOfStock = stock === 0;

  return (
    <div
      className={cn(
        'bg-white border border-[#e8d8c8] rounded-xl overflow-hidden cursor-pointer flex flex-col',
        isOutOfStock && 'opacity-60',
        className
      )}
      onClick={() => onClick?.(product)}
    >
      {/* Image */}
      <div
        className="relative h-[230px] flex items-center justify-center text-[38px] overflow-hidden"
        style={{ background: imageBg ?? '#fff8ee' }}
      >
        {discount && (
          <div className="absolute top-2 left-2 bg-[#c0392b] text-white text-[13px] font-semibold px-2 py-0.5 rounded-full leading-none">
            -{formatPrice(discount)}
          </div>
        )}
        {isImageUrl(image) ? (
          <img src={resolveImageUrl(image)} alt={name} className="h-full w-full object-cover" />
        ) : (
          <span>{image ?? '🎨'}</span>
        )}
      </div>

      {/* Body */}
      <div className="p-[13px] flex flex-col flex-1">
        {series && <div className="text-[13px] tracking-widest uppercase text-[#b08060] mb-0.5">{series}</div>}

        <div className="text-[15px] font-medium text-[#3d2b1a] leading-snug mb-0.5 line-clamp-2">{name}</div>

        <div className="flex justify-between items-center mt-auto pt-3">
          <div className="flex justify-between items-center gap-4">
            <div className="text-[16px] font-medium text-[#6b4226]">{formatPrice(finalPrice)}</div>
            <div className="text-[13px] text-[#b08060] line-through h-[18px]">{discount ? formatPrice(price) : ''}</div>
          </div>
          <button
            className="px-3 h-[28px] rounded-full bg-[#6b4226] text-white text-[13px] font-medium flex items-center justify-center shrink-0 hover:bg-[#5a3720] transition-colors cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              onClick?.(product);
            }}
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}
