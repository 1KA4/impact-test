import styles from './CartSkeleton.module.css';

export default function CartSkeleton() {
  return (
    <div className={styles.cartPage}>
      <div className={styles.cartHeader}>
        <div className={styles.loadingTitle}></div>
      </div>

      <div className={styles.cartLayout}>
        {/* Cart Items Skeleton */}
        <div className={styles.cartItems}>
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className={styles.cartItemSkeleton}>
              <div className={styles.itemImage}></div>
              <div className={styles.itemDetails}>
                <div className={styles.itemTitle}></div>
                <div className={styles.itemPrice}></div>
              </div>
              <div className={styles.itemActions}>
                <div className={styles.quantityControl}></div>
                <div className={styles.removeButton}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Skeleton */}
        <div className={styles.orderSummaryContainer}>
          <div className={styles.summaryCard}>
            <div className={styles.summaryTitle}></div>
            <div className={styles.summaryRow}></div>
            <div className={styles.summaryRow}></div>
            <div className={styles.summaryDivider}></div>
            <div className={styles.summaryTotal}></div>
            <div className={styles.checkoutButton}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
