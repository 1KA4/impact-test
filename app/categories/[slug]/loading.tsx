import Container from '@/components/ui/Container';
import ProductCardSkeleton from '@/components/ui/ProductCardSkeleton';
import styles from './_styles/CategoryPage.module.css';

export default function CategoryLoading() {
  return (
    <div className={styles.page}>
      <Container>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.loadingBackButton}></div>

            <div className={styles.titleSection}>
              <div className={styles.iconContainer}></div>
              <div>
                <div className={styles.loadingTitle}></div>
                <div className={styles.loadingProductCount}></div>
              </div>
            </div>
          </div>
        </div>

        <ProductCardSkeleton count={6} />
      </Container>
    </div>
  );
}

