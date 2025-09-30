import styles from './CategoryCardSkeleton.module.css';

interface CategoryCardSkeletonProps {
  count?: number;
}

export default function CategoryCardSkeleton({ count = 4 }: CategoryCardSkeletonProps) {
  return (
    <div
      className={styles.loadingSkeleton}
      role="status"
      aria-label="Loading categories"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={styles.skeletonCard}>
          <div className={styles.skeletonImage}></div>
          <div className={styles.skeletonContent}>
            <div className={styles.skeletonTitle}></div>
            <div className={styles.skeletonText}></div>
          </div>
        </div>
      ))}
    </div>
  );
}
