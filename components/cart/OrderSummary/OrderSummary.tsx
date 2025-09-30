'use client';

import { useCart } from '@/components/providers/CartProvider';
import { formatPrice } from '@/lib/utils';
import Button from '@/components/ui/Button';
import styles from './OrderSummary.module.css';

export default function OrderSummary() {
  const { items, totalPrice } = useCart();

  const subtotal = totalPrice;
  const shipping = 0;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    console.log('Checkout initiated', { itemCount: items.length, total });
  };

  return (
    <div className={styles.orderSummary}>
      <h2 className={styles.title}>Order Summary</h2>

      <div className={styles.breakdown}>
        <div className={styles.row}>
          <span className={styles.label}>Subtotal</span>
          <span className={styles.value}>{formatPrice(subtotal)}</span>
        </div>

        <div className={styles.row}>
          <span className={styles.label}>Shipping</span>
          <span className={styles.value}>Free</span>
        </div>
      </div>

      <div className={styles.divider}></div>

      <div className={styles.totalRow}>
        <span className={styles.totalLabel}>Total</span>
        <span className={styles.totalValue}>{formatPrice(total)}</span>
      </div>

      <Button
        onClick={handleCheckout}
        className={styles.checkoutButton}
        size="lg"
        disabled={items.length === 0}
      >
        Proceed to Checkout
      </Button>

    </div>
  );
}
