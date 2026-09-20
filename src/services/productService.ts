import { API_URL } from '@/common/constants/apiUrl';
import type { Product, ProductQueryParams } from '@/types/product';
import type { PaginatedResponse } from '@/types/pagination';
import defaultAxios from './axiosService';

const productService = {
  getProducts: (params?: ProductQueryParams) =>
    defaultAxios.get<PaginatedResponse<Product>>(API_URL.product.products, { params }),

  getProductById: (id: string) =>
    defaultAxios.get<Product>(API_URL.product.productById(id)),
};

export default productService;
