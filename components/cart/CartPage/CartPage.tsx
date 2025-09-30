'use client';

import { useCart } from '@/components/providers/CartProvider';
import CartItem from '@/components/cart/CartItem';
import OrderSummary from '@/components/cart/OrderSummary';
import EmptyCart from '@/components/cart/EmptyCart';
import styles from './CartPage.module.css';

export default function CartPage() {
  const { items } = useCart();

  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className={styles.cartPage}>
      <div className={styles.cartHeader}>
        <h1 className={styles.cartTitle}>Your Cart ({items.length})</h1>
      </div>

      <div className={styles.cartLayout}>
        <div className={styles.cartItems}>
          {items.map(item => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>

        <div className={styles.orderSummaryContainer}>
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}
