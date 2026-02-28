import type { Meta, StoryObj } from '@storybook/react';
import { SplitButton } from './SplitButton';

const defaultItems = [
  { label: 'Save', onClick: () => {} },
  { label: 'Save as draft', onClick: () => {} },
  { label: 'Export', onClick: () => {} },
];

const meta: Meta<typeof SplitButton> = {
  component: SplitButton,
  title: 'Components/SplitButton',
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'outline', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export default meta;

type Story = StoryObj<typeof SplitButton>;

export const Default: Story = {
  args: {
    label: 'Save',
    onClick: () => {},
    items: defaultItems,
  },
};

export const Secondary: Story = {
  args: {
    label: 'Options',
    items: defaultItems,
    variant: 'secondary',
  },
};

export const WithDisabledItem: Story = {
  args: {
    label: 'Actions',
    items: [
      { label: 'Edit', onClick: () => {} },
      { label: 'Disabled', onClick: () => {}, disabled: true },
      { label: 'Delete', onClick: () => {} },
    ],
  },
};
