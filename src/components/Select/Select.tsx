'use client';

import { useState, useRef, useEffect, useId, useCallback } from 'react';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'outline' | 'filled';
  /** Auto-width trigger, no checkmark on selected option — use for inline selectors like LanguageSelector */
  compact?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  className?: string;
}

export function Select({
  options,
  value,
  onChange,
  label,
  placeholder,
  error,
  disabled = false,
  size = 'md',
  variant = 'outline',
  compact = false,
  required,
  name,
  id: idProp,
  className = '',
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const uid = useId();
  const id = idProp ?? uid;
  const listboxId = `${id}-listbox`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);

  const selectedOption = options.find((o) => o.value === value);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setFocusedIndex(-1);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (
        !triggerRef.current?.contains(target) &&
        !listboxRef.current?.contains(target)
      ) {
        closeMenu();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, closeMenu]);

  useEffect(() => {
    if (!isOpen || focusedIndex < 0) return;
    const li = listboxRef.current?.children[focusedIndex] as HTMLElement | undefined;
    if (typeof li?.scrollIntoView === 'function') {
      li.scrollIntoView({ block: 'nearest' });
    }
  }, [focusedIndex, isOpen]);

  function openMenu() {
    const startIndex = options.findIndex((o) => o.value === value);
    setIsOpen(true);
    setFocusedIndex(startIndex >= 0 ? startIndex : 0);
  }

  function handleTriggerKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (isOpen && focusedIndex >= 0) {
          onChange?.(options[focusedIndex]!.value);
          closeMenu();
        } else if (!isOpen) {
          openMenu();
        }
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) {
          openMenu();
        } else {
          setFocusedIndex((i) => Math.min(i + 1, options.length - 1));
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
          setFocusedIndex(options.length - 1);
        } else {
          setFocusedIndex((i) => Math.max(i - 1, 0));
        }
        break;
      case 'Home':
        if (isOpen) {
          e.preventDefault();
          setFocusedIndex(0);
        }
        break;
      case 'End':
        if (isOpen) {
          e.preventDefault();
          setFocusedIndex(options.length - 1);
        }
        break;
      case 'Escape':
        if (isOpen) {
          e.preventDefault();
          closeMenu();
        }
        break;
      case 'Tab':
        closeMenu();
        break;
    }
  }

  function handleOptionClick(optionValue: string) {
    onChange?.(optionValue);
    closeMenu();
    triggerRef.current?.focus();
  }

  const triggerClasses = [
    styles.trigger,
    styles[size],
    styles[variant],
    compact ? styles.triggerCompact : '',
    error ? styles.triggerError : '',
    isOpen ? styles.triggerOpen : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={compact ? styles.wrapperCompact : styles.wrapper}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              {' '}*
            </span>
          )}
        </label>
      )}

      {name && <input type="hidden" name={name} value={value ?? ''} />}

      <div className={styles.control}>
        <button
          ref={triggerRef}
          type="button"
          id={id}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-activedescendant={
            isOpen && focusedIndex >= 0
              ? `${id}-option-${focusedIndex}`
              : undefined
          }
          aria-required={required}
          aria-invalid={!!error}
          disabled={disabled}
          className={triggerClasses}
          onClick={() => {
            if (disabled) return;
            isOpen ? closeMenu() : openMenu();
          }}
          onKeyDown={handleTriggerKeyDown}
        >
          <span className={styles.triggerValue}>
            {selectedOption ? (
              <>
                {selectedOption.icon && (
                  <span className={styles.icon} aria-hidden="true">
                    {selectedOption.icon}
                  </span>
                )}
                <span className={styles.valueText}>{selectedOption.label}</span>
              </>
            ) : (
              <span className={styles.placeholderText}>
                {placeholder ?? 'Select...'}
              </span>
            )}
          </span>
          <span
            className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
            aria-hidden="true"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </button>

        {isOpen && (
          <ul
            ref={listboxRef}
            id={listboxId}
            role="listbox"
            aria-label={label}
            className={compact ? styles.listboxCompact : styles.listbox}
            tabIndex={-1}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isFocused = index === focusedIndex;
              return (
                <li
                  key={option.value}
                  id={`${id}-option-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  className={[
                    styles.option,
                    isSelected ? styles.optionSelected : '',
                    isFocused ? styles.optionFocused : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleOptionClick(option.value)}
                  onMouseEnter={() => setFocusedIndex(index)}
                >
                  {option.icon && (
                    <span className={styles.icon} aria-hidden="true">
                      {option.icon}
                    </span>
                  )}
                  <span className={styles.optionLabel}>{option.label}</span>
                  {isSelected && !compact && (
                    <span className={styles.checkIcon} aria-hidden="true">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {error && (
        <span className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
