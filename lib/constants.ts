export const API_CONFIG = {
  BASE_URL: 'https://fakestoreapi.com',
  TIMEOUT: 10000,
  REVALIDATE: {
    CATEGORIES: 86400,
    PRODUCTS: 3600,
  },
} as const;

export const CART_CONFIG = {
  STORAGE_KEY: 'cart-storage',
  STORAGE_VERSION: 1,
} as const;

export const ERROR_MESSAGES = {
  TIMEOUT: 'Request timeout - please try again',
  NETWORK: 'Network error - please check your connection',
  NOT_FOUND: 'The requested resource was not found',
  GENERIC: 'Something went wrong - please try again later',
  API_FETCH: 'Failed to fetch data',
} as const;
