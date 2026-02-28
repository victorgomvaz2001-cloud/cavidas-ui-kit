import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  component: Card,
  title: 'Components/Card',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '480px' }}><Story /></div>],
  argTypes: {
    type: {
      control: 'select',
      options: ['solid', 'glass'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    children: 'Card content goes here.',
  },
};

export const WithHeaderFooter: Story = {
  args: {
    header: 'Card title',
    footer: 'Card footer',
    children: 'Body content.',
  },
};

export const WithImage: Story = {
  args: {
    header: 'With image',
    image: 'https://picsum.photos/400/200',
    children: 'Content below image.',
  },
};

export const Glass: Story = {
  args: {
    type: 'glass',
    header: 'Glass card',
    children: 'Glass style card content.',
  },
};
