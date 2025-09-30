'use client';

import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from './_styles/NotFound.module.css';

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.iconWrapper}>
          <span className={styles.iconText}>404</span>
        </div>

        <h2 className={styles.title}>Page not found</h2>

        <p className={styles.description}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className={styles.buttonGroup}>
          <Link href="/">
            <Button>
              <Home className={styles.icon} />
              Go home
            </Button>
          </Link>

          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className={styles.group}
          >
            <ArrowLeft className={styles.backIcon} />
            Go back
          </Button>
        </div>
      </div>
    </div>
  );
}
