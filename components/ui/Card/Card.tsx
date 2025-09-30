import { memo } from 'react';
import { BaseComponentProps } from '@/types';
import { cn, capitalize } from '@/lib/utils';
import styles from './Card.module.css';

interface CardProps extends BaseComponentProps {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  shadow?: 'none' | 'sm' | 'md' | 'lg';
}

function Card({
  children,
  className = '',
  padding = 'md',
  hover = true,
  shadow = 'sm',
}: CardProps) {
  const classes = cn(
    styles.card,
    styles.border,
    styles[`padding${capitalize(padding)}`],
    styles[`shadow${capitalize(shadow)}`],
    hover && styles.hover,
    className
  );

  return <div className={classes}>{children}</div>;
}

export default memo(Card);
