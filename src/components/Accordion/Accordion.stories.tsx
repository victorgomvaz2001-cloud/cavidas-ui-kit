import type { Meta, StoryObj } from '@storybook/react';
import { Accordion } from './Accordion';

const defaultItems = [
  { value: 'a', title: 'Section A', content: 'Content for section A.' },
  { value: 'b', title: 'Section B', content: 'Content for section B.' },
  { value: 'c', title: 'Section C', content: 'Content for section C.' },
];

const meta: Meta<typeof Accordion> = {
  component: Accordion,
  title: 'Components/Accordion',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '480px' }}><Story /></div>],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'lines'],
    },
    multiple: { control: 'boolean' },
    collapsible: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  args: {
    items: defaultItems,
  },
};

export const Lines: Story = {
  args: {
    items: defaultItems,
    variant: 'lines',
  },
};

export const Multiple: Story = {
  args: {
    items: defaultItems,
    multiple: true,
  },
};

export const DefaultOpen: Story = {
  args: {
    items: defaultItems,
    defaultValue: ['a'],
  },
};
