'use client';

import { useState, type ReactNode } from 'react';
import styles from './Accordion.module.css';

export interface AccordionItem {
  value: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Allow multiple items open at the same time */
  multiple?: boolean;
  /** Allow clicking an open item to close it */
  collapsible?: boolean;
  /** Values of items that start open */
  defaultValue?: string[];
  /** Visual style variant */
  variant?: 'default' | 'lines';
  /** Extra class applied to every trigger button */
  triggerClassName?: string;
  /** Extra class applied to every panel content div */
  contentClassName?: string;
  className?: string;
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function Accordion({
  items,
  multiple = false,
  collapsible = true,
  defaultValue = [],
  variant = 'default',
  triggerClassName = '',
  contentClassName = '',
  className = '',
}: AccordionProps) {
  const [openValues, setOpenValues] = useState<string[]>(defaultValue);

  function isOpen(value: string) {
    return openValues.includes(value);
  }

  function toggle(value: string) {
    if (isOpen(value)) {
      if (collapsible) {
        setOpenValues((prev) => prev.filter((v) => v !== value));
      }
    } else {
      if (multiple) {
        setOpenValues((prev) => [...prev, value]);
      } else {
        setOpenValues([value]);
      }
    }
  }

  const isLines = variant === 'lines';

  return (
    <div className={`${styles.root} ${isLines ? styles.rootLines : ''} ${className}`}>
      {items.map((item, idx) => {
        const open = isOpen(item.value);
        const isLast = idx === items.length - 1;
        const triggerId = `accordion-trigger-${item.value}`;
        const panelId = `accordion-panel-${item.value}`;

        return (
          <div
            key={item.value}
            className={`${styles.item} ${isLines ? styles.itemLines : ''} ${isLast ? styles.itemLast : ''} ${item.disabled ? styles.itemDisabled : ''}`}
          >
            <button
              id={triggerId}
              className={`${styles.trigger} ${open ? styles.triggerOpen : ''} ${triggerClassName}`}
              aria-expanded={open}
              aria-controls={panelId}
              disabled={item.disabled}
              onClick={() => toggle(item.value)}
              type="button"
            >
              <span className={styles.triggerTitle}>{item.title}</span>
              <ChevronIcon open={open} />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={`${styles.panel} ${open ? styles.panelOpen : ''}`}
            >
              <div className={styles.panelInner}>
                <div className={`${styles.panelContent} ${contentClassName}`}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
