import type { CustomCardProduct } from '@/common/components/CustomCard';

export interface CartItem {
  product: CustomCardProduct;
  quantity: number;
  nibType?: string;
}
