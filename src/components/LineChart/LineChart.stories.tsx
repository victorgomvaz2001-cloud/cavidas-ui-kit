import type { Meta, StoryObj } from '@storybook/react';
import { LineChart } from './LineChart';

const sampleData = [
  { month: 'Jan', visits: 120, signups: 80 },
  { month: 'Feb', visits: 180, signups: 95 },
  { month: 'Mar', visits: 150, signups: 110 },
  { month: 'Apr', visits: 220, signups: 140 },
  { month: 'May', visits: 200, signups: 160 },
];

const series = [
  { key: 'visits', label: 'Visits' },
  { key: 'signups', label: 'Signups' },
];

const meta: Meta<typeof LineChart> = {
  component: LineChart,
  title: 'Components/LineChart',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '720px' }}><Story /></div>],
  argTypes: {
    showGrid: { control: 'boolean' },
    showLegend: { control: 'boolean' },
    curved: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof LineChart>;

export const Default: Story = {
  args: {
    data: sampleData,
    series,
    xKey: 'month',
    height: 300,
  },
};

export const WithLegend: Story = {
  args: {
    data: sampleData,
    series,
    xKey: 'month',
    showLegend: true,
    height: 300,
  },
};

export const Linear: Story = {
  args: {
    data: sampleData,
    series,
    xKey: 'month',
    curved: false,
    height: 300,
  },
};
