export interface CreateOrderPayload {
  customerId?: string;
  note?: string;
}

export interface CreateOrderItemsBulkPayload {
  orderId: string;
  items: {
    productId: string;
    quantity: number;
    nibType?: string;
  }[];
}

export interface CreatePaymentPayload {
  orderId: string;
  method: PaymentMethod;
  amount: number;
}

export type PaymentMethod = 'COD' | 'BANK_TRANSFER';

export interface Order {
  id: string;
  customerId: string;
  note?: string;
  status: string;
  createdAt: string;
}
