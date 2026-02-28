import styles from './Avatar.module.css';

export interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  type?: 'primary' | 'secondary' | 'tertiary' | 'white';
}

const typeClass = {
  primary: styles.typePrimary,
  secondary: styles.typeSecondary,
  tertiary: styles.typeTertiary,
  white: styles.typeWhite,
} as const;

export function Avatar({
  src,
  alt = '',
  initials = '',
  size = 'md',
  type,
}: AvatarProps) {
  const colorClass = type ? typeClass[type] : '';
  return (
    <div className={`${styles.avatar} ${styles[size]} ${colorClass}`}>
      {src ? (
        <img className={styles.image} src={src} alt={alt} />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
