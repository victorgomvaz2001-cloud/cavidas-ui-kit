import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';

const options = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
  { value: 'c', label: 'Option C' },
];

const meta: Meta<typeof Select> = {
  component: Select,
  title: 'Components/Select',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '480px' }}><Story /></div>],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    variant: { control: 'select', options: ['outline', 'filled'] },
    disabled: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof Select>;

export const Default: Story = {
  args: {
    options,
    placeholder: 'Select...',
  },
};

export const WithLabel: Story = {
  args: {
    options,
    label: 'Choose option',
    placeholder: 'Select...',
  },
};

export const WithError: Story = {
  args: {
    options,
    label: 'Choose option',
    placeholder: 'Select...',
    error: 'Please select a value',
  },
};

export const Disabled: Story = {
  args: {
    options,
    label: 'Disabled',
    placeholder: 'Select...',
    disabled: true,
  },
};

export const Small: Story = {
  args: {
    options,
    placeholder: 'Select...',
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    options,
    placeholder: 'Select...',
    size: 'lg',
  },
};
