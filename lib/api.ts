import { Product, Category } from '@/types';
import { API_CONFIG, ERROR_MESSAGES } from './constants';
import { capitalize } from './utils';

async function fetchData<T>(
  url: string,
  revalidateSeconds: number = API_CONFIG.REVALIDATE.PRODUCTS
): Promise<T> {
  try {
    const response = await fetch(url, {
      next: {
        revalidate: revalidateSeconds,
        tags: [`api-${url.split('/').pop()}`],
      },
      headers: {
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(API_CONFIG.TIMEOUT),
    });

    if (!response.ok) {
      throw new Error(
        `HTTP error! status: ${response.status} - ${response.statusText}`
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError' || error.name === 'TimeoutError') {
        throw new Error(ERROR_MESSAGES.TIMEOUT);
      }
      throw new Error(`${ERROR_MESSAGES.API_FETCH}: ${error.message}`);
    }

    throw new Error(ERROR_MESSAGES.GENERIC);
  }
}

export const productApi = {
  getAll: async (): Promise<Product[]> => {
    return fetchData<Product[]>(
      `${API_CONFIG.BASE_URL}/products`,
      API_CONFIG.REVALIDATE.PRODUCTS
    );
  },
  getByCategory: async (category: string): Promise<Product[]> => {
    const encodedCategory = encodeURIComponent(category);
    return fetchData<Product[]>(
      `${API_CONFIG.BASE_URL}/products/category/${encodedCategory}`,
      API_CONFIG.REVALIDATE.PRODUCTS
    );
  },

  getCategories: async (): Promise<string[]> => {
    return fetchData<string[]>(
      `${API_CONFIG.BASE_URL}/products/categories`,
      API_CONFIG.REVALIDATE.CATEGORIES
    );
  },
};

export const categoryApi = {
  getAllWithCounts: async (): Promise<Category[]> => {
    const [categories, products] = await Promise.all([
      productApi.getCategories(),
      productApi.getAll(),
    ]);

    return categories.map(category => {
      const categoryProducts = products.filter(
        product => product.category === category
      );
      
      return {
        name: capitalize(category),
        slug: category,
        productCount: categoryProducts.length,
        image: categoryProducts[0]?.image,
      };
    });
  },

  getBySlug: async (slug: string): Promise<Category | null> => {
    try {
      const products = await productApi.getByCategory(slug);
      
      if (products.length === 0) {
        return null;
      }

      return {
        name: capitalize(slug),
        slug: slug,
        productCount: products.length,
        image: products[0]?.image,
      };
    } catch (error) {
      console.error(`Failed to fetch category ${slug}:`, error);
      return null;
    }
  },
};
