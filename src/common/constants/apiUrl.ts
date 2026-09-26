export const API_URL = {
  checkout: {
    checkout: '/checkout',
  },

  auth: {
    accounts: '/accounts',
    accountById: (id: string) => `/accounts/${id}`,
    accountRegister: '/auth/register',
    accountLogin: '/auth/login',
    accountRefresh: '/auth/refresh',
    accountLogout: '/auth/logout',
    accountChangeRole: (id: string) => `/accounts/${id}/role`,
  },

  role: {
    roles: '/roles',
    roleById: (id: string) => `/roles/${id}`,
  },

  category: {
    categories: '/categories',
    categoryById: (id: string) => `/categories/${id}`,
  },

  product: {
    products: '/products',
    productById: (id: string) => `/products/${id}`,
    productsByCategory: (categoryId: string) => `/products/category/${categoryId}`,
    productsByBrand: (brandId: string) => `/products/brand/${brandId}`,
  },

  productColor: {
    productColors: '/product-colors',
    productColorById: (id: string) => `/product-colors/${id}`,
    productColorsByProduct: (productId: string) => `/product-colors/product/${productId}`,
  },

  brand: {
    brands: '/brands',
    brandById: (id: string) => `/brands/${id}`,
  },

  customer: {
    customers: '/customers',
    customerById: (id: string) => `/customers/${id}`,
    customerByEmail: (email: string) => `/customers/email/${email}`,
  },

  address: {
    addresses: '/addresses',
    addressById: (id: string) => `/addresses/${id}`,
    addressesByCustomer: (customerId: string) => `/addresses/customer/${customerId}`,
  },

  order: {
    orders: '/orders',
    orderById: (id: string) => `/orders/${id}`,
    ordersByCustomer: (customerId: string) => `/orders/customer/${customerId}`,
  },

  orderItem: {
    orderItems: '/order-items',
    orderItemById: (id: string) => `/order-items/${id}`,
    orderItemsByOrder: (orderId: string) => `/order-items/order/${orderId}`,
    orderItemsBulk: '/order-items/bulk',
  },

  payment: {
    payments: '/payments',
    paymentById: (id: string) => `/payments/${id}`,
    paymentByOrder: (orderId: string) => `/payments/order/${orderId}`,
  },

  profile: {
    profileMe: '/profile/me',
  },

  statistics: {
    topSellingProducts: '/statistics/top-selling-products',
  },
};
