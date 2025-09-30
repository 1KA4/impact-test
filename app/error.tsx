'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from './_styles/Error.module.css';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.iconWrapper}>
          <AlertTriangle className={styles.iconWrapperIcon} />
        </div>

        <h2 className={styles.title}>Something went wrong!</h2>

        <p className={styles.description}>
          We encountered an unexpected error. Please try again or contact
          support if the problem persists.
        </p>

        <div className={styles.buttonGroup}>
          <Button onClick={reset} className={styles.group}>
            <RefreshCw className={styles.rotateIcon} />
            Try again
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

              {error.stack && (
                <>
                  <h4 className={styles.errorSection}>Stack Trace:</h4>
                  <pre className={styles.errorMessage}>{error.stack}</pre>
                </>
              )}
            </div>
          </details>
        )}
      </div>
    </div>
  );
}
