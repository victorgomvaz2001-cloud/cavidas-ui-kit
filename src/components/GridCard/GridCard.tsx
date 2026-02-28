import styles from './GridCard.module.css';

export interface GridCardProps {
  image: string;
  title: string;
  description?: string;
  variant?: 'default' | 'withTitle' | 'static';
  buttonLabel?: string;
  onButtonClick?: () => void;
  className?: string;
}

export function GridCard({
  image,
  title,
  description,
  variant = 'default',
  buttonLabel,
  onButtonClick,
  className = '',
}: GridCardProps) {
  return (
    <div className={`${styles.card} ${styles[variant]} ${className}`}>
      <img src={image} alt={title} className={styles.image} />
      <div className={styles.overlay}>
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
        {variant !== 'default' && buttonLabel && (
          <button className={styles.button} onClick={onButtonClick}>
            {buttonLabel}
          </button>
        )}
      </div>
    </div>
  );
}
