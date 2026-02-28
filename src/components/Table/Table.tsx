'use client';

import {
  ReactNode,
  TableHTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
  HTMLAttributes,
  createContext,
  useContext,
  useCallback,
  useMemo,
} from 'react';
import styles from './Table.module.css';

/* ══════════════════════════════════════════════════
   Context — shares root-level config with children
   ══════════════════════════════════════════════════ */

interface TableContextValue {
  size: 'sm' | 'md' | 'lg';
}

const TableContext = createContext<TableContextValue>({ size: 'md' });

/* ══════════════════════════════════════════════════
   Selection hook — manages selected row IDs
   ══════════════════════════════════════════════════ */

export interface UseTableSelectionReturn {
  /** Array of currently selected IDs */
  selected: string[];
  toggle: (id: string) => void;
  toggleAll: (ids: string[]) => void;
  isSelected: (id: string) => boolean;
  isAllSelected: (ids: string[]) => boolean;
  isIndeterminate: (ids: string[]) => boolean;
  clear: () => void;
}

export function useTableSelection(
  selectedIds: string[],
  onChange: (ids: string[]) => void,
): UseTableSelectionReturn {
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const toggle = useCallback(
    (id: string) => {
      const next = new Set(selectedSet);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      onChange(Array.from(next));
    },
    [selectedSet, onChange],
  );

  const toggleAll = useCallback(
    (ids: string[]) => {
      const allSelected = ids.length > 0 && ids.every((id) => selectedSet.has(id));
      onChange(allSelected ? [] : ids);
    },
    [selectedSet, onChange],
  );

  const isSelected = useCallback((id: string) => selectedSet.has(id), [selectedSet]);

  const isAllSelected = useCallback(
    (ids: string[]) => ids.length > 0 && ids.every((id) => selectedSet.has(id)),
    [selectedSet],
  );

  const isIndeterminate = useCallback(
    (ids: string[]) => {
      const count = ids.filter((id) => selectedSet.has(id)).length;
      return count > 0 && count < ids.length;
    },
    [selectedSet],
  );

  const clear = useCallback(() => onChange([]), [onChange]);

  return { selected: selectedIds, toggle, toggleAll, isSelected, isAllSelected, isIndeterminate, clear };
}

/* ══════════════════════════════════════════════════
   ScrollArea
   ══════════════════════════════════════════════════ */

export interface TableScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function ScrollArea({ children, className = '', ...rest }: TableScrollAreaProps) {
  return (
    <div className={`${styles.scrollArea} ${className}`} {...rest}>
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════════════
   Root — <table>
   ══════════════════════════════════════════════════ */

export interface TableRootProps extends TableHTMLAttributes<HTMLTableElement> {
  /** Visual variant */
  variant?: 'line' | 'outline';
  /** Cell padding size */
  size?: 'sm' | 'md' | 'lg';
  /** Alternate row background */
  striped?: boolean;
  /** Vertical borders between columns */
  showColumnBorder?: boolean;
  /** Highlight rows on hover */
  interactive?: boolean;
  children: ReactNode;
}

function Root({
  variant = 'line',
  size = 'md',
  striped = false,
  showColumnBorder = false,
  interactive = false,
  children,
  className = '',
  ...rest
}: TableRootProps) {
  const cls = [
    styles.table,
    styles[variant],
    styles[size],
    striped && styles.striped,
    showColumnBorder && styles.columnBorder,
    interactive && styles.interactive,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <TableContext.Provider value={{ size }}>
      <table className={cls} {...rest}>
        {children}
      </table>
    </TableContext.Provider>
  );
}

/* ══════════════════════════════════════════════════
   Header — <thead>
   ══════════════════════════════════════════════════ */

export type TableHeaderProps = HTMLAttributes<HTMLTableSectionElement> & { children: ReactNode };

function Header({ children, ...rest }: TableHeaderProps) {
  return <thead {...rest}>{children}</thead>;
}

/* ══════════════════════════════════════════════════
   Body — <tbody>
   ══════════════════════════════════════════════════ */

export type TableBodyProps = HTMLAttributes<HTMLTableSectionElement> & { children: ReactNode };

function Body({ children, ...rest }: TableBodyProps) {
  return <tbody {...rest}>{children}</tbody>;
}

/* ══════════════════════════════════════════════════
   Footer — <tfoot>
   ══════════════════════════════════════════════════ */

export type TableFooterProps = HTMLAttributes<HTMLTableSectionElement> & { children: ReactNode };

function Footer({ children, ...rest }: TableFooterProps) {
  return <tfoot {...rest}>{children}</tfoot>;
}

/* ══════════════════════════════════════════════════
   Row — <tr>
   ══════════════════════════════════════════════════ */

export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  /** Highlight this row as selected */
  selected?: boolean;
  children: ReactNode;
}

function Row({ selected = false, children, className = '', ...rest }: TableRowProps) {
  const cls = [selected && styles.selectedRow, className].filter(Boolean).join(' ');
  return (
    <tr className={cls || undefined} {...rest}>
      {children}
    </tr>
  );
}

/* ══════════════════════════════════════════════════
   ColumnHeader — <th>
   ══════════════════════════════════════════════════ */

export type TableColumnHeaderProps = ThHTMLAttributes<HTMLTableCellElement> & { children?: ReactNode };

function ColumnHeader({ children, className = '', ...rest }: TableColumnHeaderProps) {
  return (
    <th className={`${styles.th} ${className}`} {...rest}>
      {children}
    </th>
  );
}

/* ══════════════════════════════════════════════════
   Cell — <td>
   ══════════════════════════════════════════════════ */

export type TableCellProps = TdHTMLAttributes<HTMLTableCellElement> & { children?: ReactNode };

function Cell({ children, className = '', ...rest }: TableCellProps) {
  return (
    <td className={`${styles.td} ${className}`} {...rest}>
      {children}
    </td>
  );
}

/* ══════════════════════════════════════════════════
   Caption — <caption>
   ══════════════════════════════════════════════════ */

export interface TableCaptionProps extends HTMLAttributes<HTMLTableCaptionElement> {
  placement?: 'top' | 'bottom';
  children: ReactNode;
}

function Caption({ placement = 'bottom', children, className = '', style, ...rest }: TableCaptionProps) {
  return (
    <caption
      className={`${styles.caption} ${className}`}
      style={{ captionSide: placement, ...style }}
      {...rest}
    >
      {children}
    </caption>
  );
}

/* ══════════════════════════════════════════════════
   SelectionColumnHeader — header checkbox
   ══════════════════════════════════════════════════ */

export interface TableSelectionColumnHeaderProps extends Omit<ThHTMLAttributes<HTMLTableCellElement>, 'onChange'> {
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: () => void;
}

function SelectionColumnHeader({
  checked = false,
  indeterminate = false,
  onChange,
  className = '',
  ...rest
}: TableSelectionColumnHeaderProps) {
  return (
    <th className={`${styles.th} ${styles.selectionCell} ${className}`} {...rest}>
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={checked}
        ref={(el) => {
          if (el) el.indeterminate = indeterminate;
        }}
        onChange={onChange}
        aria-label="Select all rows"
      />
    </th>
  );
}

/* ══════════════════════════════════════════════════
   SelectionCell — row checkbox
   ══════════════════════════════════════════════════ */

export interface TableSelectionCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, 'onChange'> {
  checked?: boolean;
  onChange?: () => void;
}

function SelectionCell({
  checked = false,
  onChange,
  className = '',
  ...rest
}: TableSelectionCellProps) {
  return (
    <td className={`${styles.td} ${styles.selectionCell} ${className}`} {...rest}>
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={checked}
        onChange={onChange}
        aria-label="Select row"
      />
    </td>
  );
}

/* ══════════════════════════════════════════════════
   ActionCell — row action buttons
   ══════════════════════════════════════════════════ */

export interface TableAction {
  /** Unique key for this action */
  type: 'view' | 'edit' | 'delete' | string;
  /** Accessible label */
  label: string;
  /** Callback when clicked */
  onClick: () => void;
  /** Custom icon (ReactNode). Falls back to built-in icons for view/edit/delete */
  icon?: ReactNode;
  /** Disabled state */
  disabled?: boolean;
}

export interface TableActionCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  actions: TableAction[];
}

const builtInIcons: Record<string, ReactNode> = {
  view: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  edit: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  ),
  delete: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  ),
};

const actionVariantCls: Record<string, string> = {
  view: styles.actionBtnView ?? '',
  edit: styles.actionBtnEdit ?? '',
  delete: styles.actionBtnDelete ?? '',
};

function ActionCell({ actions, className = '', ...rest }: TableActionCellProps) {
  return (
    <td className={`${styles.td} ${styles.actionsCell} ${className}`} {...rest}>
      <div className={styles.actionsGroup}>
        {actions.map((action) => (
          <button
            key={action.type}
            className={`${styles.actionBtn} ${actionVariantCls[action.type] ?? ''}`}
            onClick={(e) => {
              e.stopPropagation();
              action.onClick();
            }}
            disabled={action.disabled}
            aria-label={action.label}
            title={action.label}
            type="button"
          >
            {action.icon ?? builtInIcons[action.type] ?? action.label.charAt(0).toUpperCase()}
          </button>
        ))}
      </div>
    </td>
  );
}

// Suppress unused warning — TableContext is used by sub-components via useContext
void useContext;

/* ══════════════════════════════════════════════════
   Compound export
   ══════════════════════════════════════════════════ */

export const Table = {
  Root,
  ScrollArea,
  Header,
  Body,
  Footer,
  Row,
  ColumnHeader,
  Cell,
  Caption,
  SelectionColumnHeader,
  SelectionCell,
  ActionCell,
};
