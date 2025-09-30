'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw, Home, ShoppingBag } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import styles from './_styles/CartError.module.css';

export default function CartError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Cart page error:', error);
  }, [error]);

  return (
    <Container>
      <div className={styles.content}>
        <div className={styles.iconContainer}>
          <AlertTriangle />
        </div>

        <h2 className={styles.title}>Failed to load cart</h2>

        <p className={styles.description}>
          We encountered an error while loading your shopping cart. This might be
          a temporary issue. Please try again.
        </p>

        <div className={styles.actions}>
          <Button onClick={reset}>
            <RefreshCw className={styles.icon} />
            Try again
          </Button>

          <Button
            variant="outline"
            onClick={() => (window.location.href = '/')}
          >
            <ShoppingBag className={styles.icon} />
            Continue Shopping
          </Button>

          <Button
            variant="outline"
            onClick={() => (window.location.href = '/')}
          >
            <Home className={styles.icon} />
            Go home
          </Button>
        </div>

        {process.env.NODE_ENV === 'development' && error && (
          <details className={styles.details}>
            <summary className={styles.summary}>
              Error details (development only)
            </summary>
            <div className={styles.errorInfo}>
              <h4 className={styles.errorSection}>Error Message:</h4>
              <pre className={styles.errorMessage}>{error.message}</pre>

              {error.digest && (
                <>
                  <h4 className={styles.errorSection}>Error Digest:</h4>
                  <pre className={styles.errorMessage}>{error.digest}</pre>
                </>
              )}
            </div>
          </details>
        )}
      </div>
    </Container>
  );
}
