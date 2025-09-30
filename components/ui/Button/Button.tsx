'use client';

import { ButtonHTMLAttributes, memo } from 'react';
import { ButtonVariant, ButtonSize, BaseComponentProps } from '@/types';
import { cn } from '@/lib/utils';
import styles from './Button.module.css';

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    BaseComponentProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

const ButtonComponent = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  className = '',
  disabled,
  ...props
}: ButtonProps) => {
  const classes = cn(
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    loading && styles.loading,
    className
  );

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <div className={styles.loadingContent}>
          <div className={styles.spinner} />
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};

const Button = memo(ButtonComponent);

export default Button;
