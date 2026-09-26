export type PaymentMethod = 'cod' | 'bank_transfer';

export interface CheckoutNewAddress {
  address: string;
  city?: string;
  country?: string;
}

export interface CheckoutItemPayload {
  productId: string;
  quantity: number;
}

export interface CheckoutPayload {
  name?: string;
  phone?: string;
  email?: string;
  addressId?: string;
  newAddress?: CheckoutNewAddress;
  items: CheckoutItemPayload[];
  paymentMethod?: PaymentMethod;
}

export interface OrderItem {
  id: string;
  productId?: string;
  quantity: number;
  unitPrice: number;
  product?: { id: string; name: string; price: number } | null;
}

export interface OrderPayment {
  id: string;
  method?: string;
  status?: string;
  amount?: number;
  paidAt?: string;
}

export interface OrderAddress {
  id: string;
  address: string;
  city?: string;
  country: string;
}

export interface Order {
  id: string;
  customerId?: string;
  addressId?: string;
  status: string;
  totalAmount?: number;
  orderedAt: string;
  items: OrderItem[];
  payment?: OrderPayment | null;
  address?: OrderAddress | null;
}
