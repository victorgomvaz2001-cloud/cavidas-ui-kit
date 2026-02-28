import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from './Tabs';

const tabItems = [
  { value: 'tab1', label: 'Tab 1', content: <p>Content for tab 1.</p> },
  { value: 'tab2', label: 'Tab 2', content: <p>Content for tab 2.</p> },
  { value: 'tab3', label: 'Tab 3', content: <p>Content for tab 3.</p> },
];

const meta: Meta<typeof Tabs> = {
  component: Tabs,
  title: 'Components/Tabs',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '480px' }}><Story /></div>],
  argTypes: {
    variant: {
      control: 'select',
      options: ['line', 'enclosed'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Tabs>;

export const Line: Story = {
  args: {
    items: tabItems,
    variant: 'line',
  },
};

export const Enclosed: Story = {
  args: {
    items: tabItems,
    variant: 'enclosed',
  },
};

export const DefaultTab: Story = {
  args: {
    items: tabItems,
    defaultValue: 'tab2',
  },
};
