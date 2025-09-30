import Link from 'next/link';
import { Home, Grid3X3 } from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from './_styles/CategoryNotFound.module.css';

export default function CategoryNotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <div className={styles.iconContainer}>
          <Grid3X3 />
        </div>

        <h2 className={styles.title}>Category not found</h2>

        <p className={styles.description}>
          The category you&apos;re looking for doesn&apos;t exist or has been moved.
          Please return to the home page to browse our products.
        </p>

        <div className={styles.actions}>
          <Link href="/" prefetch={true}>
            <Button className={styles.browseButton}>
              <Home />
              Go to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
