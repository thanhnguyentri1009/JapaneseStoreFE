import { API_URL } from '@/common/constants/apiUrl';
import type { CheckoutPayload, Order } from '@/types/order';
import type { PaginatedResponse } from '@/types/pagination';
import defaultAxios from './axiosService';

const orderService = {
  checkout: (payload: CheckoutPayload) => defaultAxios.post<Order>(API_URL.checkout.checkout, payload),

  getMyOrders: () => defaultAxios.get<PaginatedResponse<Order>>(API_URL.order.orders, { params: { perPage: 50 } }),

  getOrdersByCustomer: (customerId: string) => defaultAxios.get<Order[]>(API_URL.order.ordersByCustomer(customerId)),
};

export default orderService;
