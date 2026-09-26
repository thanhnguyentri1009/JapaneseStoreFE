import { API_URL } from '@/common/constants/apiUrl';
import type { TopSellingProduct, TopSellingProductsParams } from '@/types/statistics';
import defaultAxios from './axiosService';

const statisticsService = {
  getTopSellingProducts: (params?: TopSellingProductsParams) =>
    defaultAxios.get<TopSellingProduct[]>(API_URL.statistics.topSellingProducts, { params }),
};

export default statisticsService;
