export interface Brand {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface ProductDetail {
  nibType?: string;
  inkType?: string;
  size?: number;
  stock: number;
  isActive: boolean;
  descriptions?: string | null;
}

export interface Product {
  id: string;
  name: string;
  brand?: Brand;
  category?: Category;
  series?: string;
  price: number | string;
  discount?: number;
  detail?: ProductDetail | null;
  features?: string[];
  image?: string;
}

export interface ProductQueryParams {
  page?: number;
  perPage?: number;
  searchText?: string;
  size?: number;
  sort?: string;
  categoryId?: string;
  brandId?: string;
}
