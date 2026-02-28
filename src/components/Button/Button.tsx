import { ButtonHTMLAttributes, ReactElement } from 'react';
import styles from './Button.module.css';
import { Spinner } from '../Spinner'; // Extended for login page use case

const ICONS = {
  logout: (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
} satisfies Record<string, ReactElement>;

export type IconName = keyof typeof ICONS;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'outlineSecondary' | 'ghost' | 'glass' | 'iconGhost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean; // Extended for login page use case
  icon?: IconName;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  loading = false, // Extended for login page use case
  disabled,
  icon,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {/* Extended for login page use case */}
      {loading && <Spinner size="sm" />}
      {icon && ICONS[icon]}
      {children}
    </button>
  );
}
