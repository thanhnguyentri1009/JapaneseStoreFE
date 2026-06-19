import { API_URL } from '@/common/constants/apiUrl';
import type { CreateOrderPayload, CreateOrderItemsBulkPayload, CreatePaymentPayload, Order } from '@/types/order';
import defaultAxios from './axiosService';

const orderService = {
  createOrder: (payload: CreateOrderPayload) =>
    defaultAxios.post<Order>(API_URL.order.orders, payload),

  createOrderItemsBulk: (payload: CreateOrderItemsBulkPayload) =>
    defaultAxios.post(API_URL.orderItem.orderItemsBulk, payload),

  createPayment: (payload: CreatePaymentPayload) =>
    defaultAxios.post(API_URL.payment.payments, payload),

  getOrdersByCustomer: (customerId: string) =>
    defaultAxios.get<Order[]>(API_URL.order.ordersByCustomer(customerId)),
};

export default orderService;
