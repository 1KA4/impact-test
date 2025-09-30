import { BaseComponentProps } from '@/types';
import styles from './Container.module.css';

interface ContainerProps extends BaseComponentProps {
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export default function Container({
  children,
  className = '',
  maxWidth = 'xl',
  padding = 'md',
}: ContainerProps) {
  const maxWidthClass =
    styles[`maxWidth${maxWidth.charAt(0).toUpperCase() + maxWidth.slice(1)}`];
  const paddingClass =
    styles[`padding${padding.charAt(0).toUpperCase() + padding.slice(1)}`];

  const classes = [styles.container, maxWidthClass, paddingClass, className]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
