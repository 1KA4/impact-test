import { ShoppingCart } from 'lucide-react';
import styles from './EmptyCart.module.css';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function EmptyCart() {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}><ShoppingCart /></div>
      <h2 className={styles.emptyTitle}>Your cart is empty</h2>
      <p className={styles.emptyDescription}>
        Looks like you haven&apos;t added any items to your cart yet. Start
        shopping to fill it up!
      </p>
      <Link href="/">
        <Button>Shop Now</Button>
      </Link>
    </div>
  );
}
