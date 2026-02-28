'use client';

import { ReactNode, useEffect, useState } from 'react';
import styles from './Modal.module.css';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

type Phase = 'closed' | 'open' | 'closing';

export function Modal({ open, onClose, title, children }: ModalProps) {
  const [phase, setPhase] = useState<Phase>(open ? 'open' : 'closed');

  useEffect(() => {
    if (open) {
      setPhase('open');
    } else if (phase === 'open') {
      setPhase('closing');
    }
  }, [open, phase]);

  if (phase === 'closed') return null;

  return (
    <div
      className={`${styles.overlay} ${phase === 'closing' ? styles.overlayOut : styles.overlayIn}`}
      onClick={onClose}
      data-testid="modal-overlay"
    >
      <div
        className={`${styles.modal} ${phase === 'closing' ? styles.modalOut : styles.modalIn}`}
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget && phase === 'closing') {
            setPhase('closed');
          }
        }}
      >
        <div className={styles.header}>
          {title && <h2 className={styles.title}>{title}</h2>}
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close"
          >
            &times;
          </button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  );
}
