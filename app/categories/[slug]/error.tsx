'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import styles from './_styles/CategoryError.module.css';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function CategoryError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Category page error:', error);
  }, [error]);

  return (
    <div className={styles.page}>
      <Container>
        <div className={styles.content}>
          <div className={styles.iconContainer}>
            <AlertTriangle />
          </div>

          <h2 className={styles.title}>Failed to load category</h2>

          <p className={styles.description}>
            We encountered an error while loading this category. This might be a
            temporary issue with our servers.
          </p>

          <div className={styles.actions}>
            <Button onClick={reset} className={styles.retryButton}>
              <RefreshCw />
              Try again
            </Button>

            <Button
              variant="outline"
              onClick={() => (window.location.href = '/')}
              className={styles.browseButton}
            >
              <Home />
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
    </div>
  );
}
