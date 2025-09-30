'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import Container from '@/components/ui/Container';
import { useCart } from '@/components/providers/CartProvider';
import styles from './Header.module.css';

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className={styles.header}>
      <Container className={styles.content}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <ShoppingBag />
          </div>
          <span className={styles.logoText}>Impact</span>
        </Link>

        <div className={styles.actions}>
          <Link
            href="/cart"
            className={styles.cartLink}
            aria-label="Shopping cart"
          >
            <ShoppingBag />
            {totalItems > 0 && (
              <span className={styles.cartBadge}>
                {totalItems > 99 ? '99+' : totalItems}
              </span>
            )}
          </Link>
        </div>
      </Container>
    </header>
  );
}
