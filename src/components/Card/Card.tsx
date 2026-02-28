import { ReactNode } from 'react';
import styles from './Card.module.css';

export interface CardProps {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  type?: 'solid' | 'glass';
  image?: string;
}

export function Card({ header, footer, children, className = '', type = 'solid', image }: CardProps) {
  return (
    <div className={`${styles.card} ${styles[type]} ${className}`}>
      {image && <img src={image} alt="" className={styles.image} />}
      {header && <h3 className={styles.header}>{header}</h3>}
      <div className={styles.body}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>
  );
}
