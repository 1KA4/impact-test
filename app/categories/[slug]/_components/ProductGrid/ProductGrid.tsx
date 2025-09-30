import { productApi } from '@/lib/api';
import ProductCard from '../ProductCard';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
  categorySlug: string;
}

async function ProductList({ categorySlug }: { categorySlug: string }) {
  try {
    const products = await productApi.getByCategory(categorySlug);

    if (products.length === 0) {
      return (
        <div className={styles.emptyState}>
          <h3>No products found</h3>
          <p>
            We&apos;re sorry, but there are no products available in this category at
            the moment.
          </p>
        </div>
      );
    }

    return (
      <div className={styles.grid}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  } catch {
    return (
      <div className={styles.errorState}>
        <h3>Failed to load products</h3>
        <p>
          We encountered an error while loading the products. Please try again
          later.
        </p>
      </div>
    );
  }
}

export default function ProductGrid({ categorySlug }: ProductGridProps) {
  return <ProductList categorySlug={categorySlug} />;
}
