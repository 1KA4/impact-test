'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global application error:', error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Error - Impact Store</title>
        <style>{`
          :root {
            --color-red-100: #fee2e2;
            --color-red-600: #dc2626;
            --color-gray-50: #f9fafb;
            --color-gray-100: #f3f4f6;
            --color-gray-200: #e5e7eb;
            --color-gray-600: #4b5563;
            --color-gray-700: #374151;
            --color-gray-900: #111827;
            --color-blue-600: #2563eb;
            --color-blue-700: #1d4ed8;
          }

          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background-color: var(--color-gray-50);
            color: var(--color-gray-900);
          }

          .page {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1rem;
          }

          .container {
            max-width: 42rem;
            width: 100%;
            text-align: center;
          }

          .iconContainer {
            display: inline-flex;
            padding: 1rem;
            border-radius: 50%;
            background-color: var(--color-red-100);
            margin-bottom: 1.5rem;
          }

          .icon {
            width: 3rem;
            height: 3rem;
            color: var(--color-red-600);
          }

          .title {
            font-size: 1.875rem;
            font-weight: 700;
            color: var(--color-gray-900);
            margin-bottom: 1rem;
          }

          .description {
            font-size: 1rem;
            color: var(--color-gray-600);
            margin-bottom: 2rem;
            line-height: 1.5;
          }

          .actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
          }

          .button {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.75rem 1.5rem;
            font-size: 1rem;
            font-weight: 500;
            border-radius: 0.5rem;
            cursor: pointer;
            transition: background-color 0.2s;
            border: none;
            font-family: inherit;
          }

          .buttonPrimary {
            color: white;
            background-color: var(--color-blue-600);
          }

          .buttonPrimary:hover {
            background-color: var(--color-blue-700);
          }

          .buttonOutline {
            color: var(--color-gray-700);
            background-color: white;
            border: 1px solid var(--color-gray-200);
          }

          .buttonOutline:hover {
            background-color: var(--color-gray-50);
          }

          .buttonIcon {
            width: 1rem;
            height: 1rem;
          }

          .details {
            margin-top: 2rem;
            text-align: left;
            background-color: white;
            border: 1px solid var(--color-gray-200);
            border-radius: 0.5rem;
            padding: 1rem;
          }

          .summary {
            cursor: pointer;
            font-weight: 600;
            color: var(--color-gray-700);
            margin-bottom: 0.5rem;
          }

          .errorInfo {
            margin-top: 1rem;
          }

          .errorSection {
            margin-bottom: 0.5rem;
            font-weight: 600;
          }

          .errorMessage {
            margin-top: 0.5rem;
            padding: 1rem;
            background-color: var(--color-gray-100);
            border-radius: 0.375rem;
            font-size: 0.875rem;
            overflow: auto;
            color: var(--color-red-600);
            font-family: monospace;
            white-space: pre-wrap;
            word-wrap: break-word;
          }
        `}</style>
      </head>
      <body>
        <div className="page">
          <div className="container">
            <div className="iconContainer">
              <AlertTriangle className="icon" />
            </div>

            <h2 className="title">Something went wrong!</h2>

            <p className="description">
              A critical error occurred in the application. Please try refreshing
              the page or contact support if the problem persists.
            </p>

            <div className="actions">
              <button onClick={reset} className="button buttonPrimary">
                <RefreshCw className="buttonIcon" />
                Try again
              </button>

              <button
                onClick={() => (window.location.href = '/')}
                className="button buttonOutline"
              >
                Go home
              </button>
            </div>

            {process.env.NODE_ENV === 'development' && error && (
              <details className="details">
                <summary className="summary">
                  Error details (development only)
                </summary>
                <div className="errorInfo">
                  <h4 className="errorSection">Error Message:</h4>
                  <pre className="errorMessage">{error.message}</pre>

                  {error.digest && (
                    <>
                      <h4 className="errorSection">Error Digest:</h4>
                      <pre className="errorMessage">{error.digest}</pre>
                    </>
                  )}

                  {error.stack && (
                    <>
                      <h4 className="errorSection">Stack Trace:</h4>
                      <pre className="errorMessage">{error.stack}</pre>
                    </>
                  )}
                </div>
              </details>
            )}
          </div>
        </div>
      </body>
    </html>
  );
}
