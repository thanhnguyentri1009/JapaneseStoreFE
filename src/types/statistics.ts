export interface TopSellingProduct {
  productId: string;
  productName: string;
  image: string | null;
  totalQuantitySold: number;
  totalRevenue: number;
}

export interface TopSellingProductsParams {
  month?: number;
  year?: number;
  limit?: number;
}
