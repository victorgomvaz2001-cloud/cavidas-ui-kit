import type { Meta, StoryObj } from '@storybook/react';
import { PieChart } from './PieChart';

const sampleData = [
  { name: 'A', value: 40 },
  { name: 'B', value: 30 },
  { name: 'C', value: 20 },
  { name: 'D', value: 10 },
];

const meta: Meta<typeof PieChart> = {
  component: PieChart,
  title: 'Components/PieChart',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '720px' }}><Story /></div>],
  argTypes: {
    donut: { control: 'boolean' },
    showLegend: { control: 'boolean' },
    showTooltip: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof PieChart>;

export const Default: Story = {
  args: {
    data: sampleData,
    height: 300,
  },
};

export const Donut: Story = {
  args: {
    data: sampleData,
    donut: true,
    height: 300,
  },
};

export const NoLegend: Story = {
  args: {
    data: sampleData,
    showLegend: false,
    height: 300,
  },
};
