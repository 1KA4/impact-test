'use client';

import Image from 'next/image';
import { Trash2, Minus, Plus } from 'lucide-react';
import { CartItem as CartItemType } from '@/types';
import { useCart } from '@/components/providers/CartProvider';
import { formatPrice } from '@/lib/utils';
import styles from './CartItem.module.css';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();

  const handleQuantityChange = (newQuantity: number) => {
    updateQuantity(item.product.id, newQuantity);
  };

  const handleRemove = () => {
    removeItem(item.product.id);
  };

  const handleIncrement = () => {
    handleQuantityChange(item.quantity + 1);
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      handleQuantityChange(item.quantity - 1);
    } else {
      handleRemove();
    }
  };

  const itemTotal = item.product.price * item.quantity;

  return (
    <div className={styles.cartItem}>
      <div className={styles.imageContainer}>
        <Image
          src={item.product.image}
          alt={item.product.title}
          width={80}
          height={80}
          className={styles.image}
        />
      </div>

      <div className={styles.productInfo}>
        <h3 className={styles.productName}>{item.product.title}</h3>
        <p className={styles.unitPrice}>
          Price: {formatPrice(item.product.price)}
        </p>
      </div>

      <div className={styles.quantityControls}>
        <button
          onClick={handleDecrement}
          className={styles.quantityButton}
          aria-label="Decrease quantity"
        >
          <Minus />
        </button>

        <span className={styles.quantity}>{item.quantity}</span>

        <button
          onClick={handleIncrement}
          className={styles.quantityButton}
          aria-label="Increase quantity"
        >
          <Plus />
        </button>
      </div>

      <div className={styles.itemTotal}>{formatPrice(itemTotal)}</div>

      <button
        onClick={handleRemove}
        className={styles.removeButton}
        aria-label="Remove item from cart"
      >
        <Trash2 />
      </button>
    </div>
  );
}
