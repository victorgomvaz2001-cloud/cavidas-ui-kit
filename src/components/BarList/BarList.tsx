import styles from './BarList.module.css';

const COLORS = ['#166534', '#16a34a', '#22c55e', '#0ea5e9', '#d97706', '#8b5cf6', '#ef4444'];

export interface BarListItem {
  name: string;
  value: number;
  color?: string;
}

export interface BarListProps {
  data: BarListItem[];
  /** Custom formatter for the value label (default: toLocaleString) */
  valueFormat?: (value: number) => string;
  className?: string;
}

export function BarList({ data, valueFormat, className = '' }: BarListProps) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className={`${styles.root} ${className}`}>
      {data.map((item, i) => (
        <div key={item.name} className={styles.item}>
          <div className={styles.labelRow}>
            <span className={styles.name}>{item.name}</span>
            <span className={styles.value}>
              {valueFormat ? valueFormat(item.value) : item.value.toLocaleString()}
            </span>
          </div>
          <div className={styles.track}>
            <div
              className={styles.bar}
              style={{
                width: `${(item.value / max) * 100}%`,
                backgroundColor: item.color ?? COLORS[i % COLORS.length],
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
