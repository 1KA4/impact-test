import styles from './ProductCardSkeleton.module.css';

interface ProductCardSkeletonProps {
  count?: number;
}

export default function ProductCardSkeleton({ count = 6 }: ProductCardSkeletonProps) {
  return (
    <div className={styles.skeletonGrid}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={styles.skeletonCard}>
          <div className={styles.skeletonImage}></div>
          <div className={styles.skeletonContent}>
            <div className={styles.skeletonTitle}></div>
            <div className={styles.skeletonDescription}></div>
            <div className={styles.skeletonPriceButtonRow}>
              <div className={styles.skeletonPrice}></div>
              <div className={styles.skeletonButton}></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
