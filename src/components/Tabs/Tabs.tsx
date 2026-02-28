'use client';

import { useState, type ReactNode } from 'react';
import styles from './Tabs.module.css';

export interface TabItem {
  value: string;
  label: ReactNode;
  /** Optional icon rendered to the left of the label */
  icon?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  /** Controlled active value */
  value?: string;
  /** Initial active value (uncontrolled) */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /**
   * `'line'`     — underline indicator on the active trigger (default)
   * `'enclosed'` — pill/box style with a filled active state
   */
  variant?: 'line' | 'enclosed';
  className?: string;
}

export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  variant = 'line',
  className = '',
}: TabsProps) {
  const [internalValue, setInternalValue] = useState<string>(
    defaultValue ?? items[0]?.value ?? '',
  );

  const current = value !== undefined ? value : internalValue;

  function select(v: string) {
    if (value === undefined) setInternalValue(v);
    onValueChange?.(v);
  }

  return (
    <div className={`${styles.root} ${className}`}>
      {/* ── Trigger list ── */}
      <div
        role="tablist"
        className={`${styles.list} ${variant === 'enclosed' ? styles.listEnclosed : styles.listLine}`}
      >
        {items.map((item) => {
          const isActive = current === item.value;
          return (
            <button
              key={item.value}
              role="tab"
              id={`tab-${item.value}`}
              aria-selected={isActive}
              aria-controls={`tabpanel-${item.value}`}
              disabled={item.disabled}
              onClick={() => !item.disabled && select(item.value)}
              className={[
                styles.trigger,
                variant === 'enclosed' ? styles.triggerEnclosed : styles.triggerLine,
                isActive
                  ? variant === 'enclosed'
                    ? styles.triggerEnclosedActive
                    : styles.triggerLineActive
                  : '',
                item.disabled ? styles.triggerDisabled : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {item.icon && <span className={styles.icon}>{item.icon}</span>}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── Content panels ── */}
      {items.map((item) => (
        <div
          key={item.value}
          role="tabpanel"
          id={`tabpanel-${item.value}`}
          aria-labelledby={`tab-${item.value}`}
          hidden={current !== item.value}
          className={styles.panel}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
