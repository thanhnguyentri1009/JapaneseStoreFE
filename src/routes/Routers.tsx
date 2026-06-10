export const CUSTOMER_ROUTES = {
  HOME: "/",
  CATEGORY: "/danh-muc",
  CATEGORY_DETAIL: (slug: string) => `/danh-muc/${slug}`,
  BRAND: "/thuong-hieu",
  BLOG: "/blog",
  ABOUT: "/gioi-thieu",
  PRODUCTS: "/san-pham",
  PRODUCT_DETAIL: (id: string) => `/san-pham/${id}`,
  CART: "/gio-hang",
  CHECKOUT: "/thanh-toan",
  LOGIN: "/dang-nhap",
  REGISTER: "/dang-ky",
  PROFILE: "/tai-khoan",
  ORDERS: "/tai-khoan/don-hang",
} as const;

export const ADMIN_ROUTES = {
  DASHBOARD: "/admin",
  PRODUCTS: "/admin/san-pham",
  PRODUCT_CREATE: "/admin/san-pham/tao-moi",
  PRODUCT_EDIT: (id: string) => `/admin/san-pham/${id}/chinh-sua`,
  CATEGORIES: "/admin/danh-muc",
  ORDERS: "/admin/don-hang",
  ORDER_DETAIL: (id: string) => `/admin/don-hang/${id}`,
  CUSTOMERS: "/admin/khach-hang",
  CUSTOMER_DETAIL: (id: string) => `/admin/khach-hang/${id}`,
} as const;
