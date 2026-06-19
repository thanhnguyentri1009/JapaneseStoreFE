export const routes = {
  HOME: '/',
  BRAND: '/brand',
  BLOG: '/blog',
  ABOUT: '/about',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (id: string) => `/products/${id}`,
  CART: '/cart',
  CHECKOUT: '/checkout',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
  ORDERS: '/profile/orders',
} as const;
