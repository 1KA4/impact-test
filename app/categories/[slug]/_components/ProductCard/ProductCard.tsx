'use client';

import { memo } from 'react';
import Image from 'next/image';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/components/providers/CartProvider';
import { formatPrice } from '@/lib/utils';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const { addItem, removeItem, isInCart } = useCart();
  
  const inCart = isInCart(product.id);

  return (
    <Card className={styles.card} padding="none">
      <div className={styles.imageContainer}>
        <Image
          src={product.image}
          alt={product.title}
          width={300}
          height={200}
          className={styles.image}
          priority={false}
          loading="lazy"
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{product.title}</h3>

        <p className={styles.description}>
          {product.description}
        </p>

        <div className={styles.priceButtonRow}>
          <div className={styles.price}>{formatPrice(product.price)}</div>

          {inCart ? (
            <Button
              onClick={() => removeItem(product.id)}
              variant="outline"
              className={styles.removeButton}
              size="md"
              aria-label={`Remove ${product.title} from cart`}
            >
              <Trash2 />
              Remove from Cart
            </Button>
          ) : (
            <Button
              onClick={() => addItem(product, 1)}
              className={styles.addButton}
              size="md"
              aria-label={`Add ${product.title} to cart`}
            >
              <ShoppingCart />
              Add to Cart
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

export default memo(ProductCard);
