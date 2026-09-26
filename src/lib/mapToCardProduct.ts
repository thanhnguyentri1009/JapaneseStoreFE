import type { CustomCardProduct } from '@/common/components/CustomCard';
import type { Product } from '@/types/product';

export function mapToCardProduct(p: Product): CustomCardProduct {
  return {
    id: p.id,
    name: p.name,
    brand: p.brand?.name,
    series: p.series,
    nibType: p.detail?.nibType,
    inkType: p.detail?.inkType,
    size: p.detail?.size,
    price: Number(p.price),
    discount: p.discount !== undefined ? Number(p.discount) : undefined,
    stock: p.detail?.stock ?? 0,
    isActive: p.detail?.isActive ?? false,
    description: p.detail?.descriptions ?? undefined,
    features: p.features,
    image: p.image,
  };
}
