// Styles
import './styles/base.css';

// ── Components ──────────────────────────────────────────────────────────────

export { Button } from './components/Button';
export type { ButtonProps } from './components/Button';

export { Input } from './components/Input';
export type { InputProps } from './components/Input';

export { TextArea } from './components/TextArea';
export type { TextAreaProps } from './components/TextArea';

export { Badge } from './components/Badge';
export type { BadgeProps } from './components/Badge';

export { Avatar } from './components/Avatar';
export type { AvatarProps } from './components/Avatar';

export { Spinner } from './components/Spinner';
export type { SpinnerProps } from './components/Spinner';

export { Card } from './components/Card';
export type { CardProps } from './components/Card';

export { Modal } from './components/Modal';
export type { ModalProps } from './components/Modal';

export { Alert } from './components/Alert';
export type { AlertProps } from './components/Alert';

export { Select } from './components/Select';
export type { SelectProps, SelectOption } from './components/Select';

export { Accordion } from './components/Accordion';
export type { AccordionProps, AccordionItem } from './components/Accordion';

export { Tabs } from './components/Tabs';
export type { TabsProps, TabItem } from './components/Tabs';

export { EmptyState } from './components/EmptyState';
export type { EmptyStateProps } from './components/EmptyState';

export { AuthorCard } from './components/AuthorCard';
export type { AuthorCardProps } from './components/AuthorCard';

export { GridCard } from './components/GridCard';
export type { GridCardProps } from './components/GridCard';

// EventCard is an alias for GridCard (backward compat)
export { GridCard as EventCard } from './components/GridCard';

export { Autocomplete } from './components/Autocomplete';
export type { AutocompleteProps, AutocompleteOption } from './components/Autocomplete';

export { SplitButton } from './components/SplitButton';
export type { SplitButtonProps, SplitButtonItem } from './components/SplitButton';

export { HeroSection } from './components/HeroSection';
export type { HeroSectionProps } from './components/HeroSection';

export { BarChart } from './components/BarChart';
export type { BarChartProps, BarChartSeries } from './components/BarChart';

export { LineChart } from './components/LineChart';
export type { LineChartProps, LineChartSeries } from './components/LineChart';

export { PieChart } from './components/PieChart';
export type { PieChartProps, PieChartItem } from './components/PieChart';

export { BarList } from './components/BarList';
export type { BarListProps, BarListItem } from './components/BarList';

export { Table, useTableSelection } from './components/Table';
export type {
  TableRootProps,
  TableScrollAreaProps,
  TableHeaderProps,
  TableBodyProps,
  TableFooterProps,
  TableRowProps,
  TableColumnHeaderProps,
  TableCellProps,
  TableCaptionProps,
  TableSelectionColumnHeaderProps,
  TableSelectionCellProps,
  TableActionCellProps,
  TableAction,
  UseTableSelectionReturn,
} from './components/Table';

export { RichTextEditor } from './components/RichTextEditor';
export type { RichTextEditorProps } from './components/RichTextEditor';

export { Footer, defaultFooterLinks } from './components/Footer';
export type { FooterProps, FooterLink, FooterLinkGroup } from './components/Footer';
