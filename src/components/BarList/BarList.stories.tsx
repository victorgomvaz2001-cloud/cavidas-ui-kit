import type { Meta, StoryObj } from '@storybook/react';
import { BarList } from './BarList';

const sampleData = [
  { name: 'Chrome', value: 4200 },
  { name: 'Safari', value: 2800 },
  { name: 'Firefox', value: 1500 },
  { name: 'Edge', value: 900 },
  { name: 'Other', value: 600 },
];

const meta: Meta<typeof BarList> = {
  component: BarList,
  title: 'Components/BarList',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '720px' }}><Story /></div>],
};

export default meta;

type Story = StoryObj<typeof BarList>;

export const Default: Story = {
  args: {
    data: sampleData,
  },
};

export const WithCustomFormat: Story = {
  args: {
    data: sampleData,
    valueFormat: (v) => `${(v / 1000).toFixed(1)}k`,
  },
};
