import type { Meta, StoryObj } from '@storybook/react';
import { BarChart } from './BarChart';

const sampleData = [
  { name: 'Jan', sales: 40, orders: 24 },
  { name: 'Feb', sales: 30, orders: 18 },
  { name: 'Mar', sales: 50, orders: 32 },
  { name: 'Apr', sales: 44, orders: 28 },
  { name: 'May', sales: 60, orders: 40 },
];

const series = [
  { key: 'sales', label: 'Sales' },
  { key: 'orders', label: 'Orders' },
];

const meta: Meta<typeof BarChart> = {
  component: BarChart,
  title: 'Components/BarChart',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '720px' }}><Story /></div>],
  argTypes: {
    showGrid: { control: 'boolean' },
    showLegend: { control: 'boolean' },
    showTooltip: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof BarChart>;

export const Default: Story = {
  args: {
    data: sampleData,
    series,
    xKey: 'name',
    height: 300,
  },
};

export const WithLegend: Story = {
  args: {
    data: sampleData,
    series,
    showLegend: true,
    height: 300,
  },
};

export const NoGrid: Story = {
  args: {
    data: sampleData,
    series,
    showGrid: false,
    height: 300,
  },
};
