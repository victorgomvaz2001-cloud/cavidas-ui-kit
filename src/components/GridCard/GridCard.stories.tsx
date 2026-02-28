import type { Meta, StoryObj } from '@storybook/react';
import { GridCard } from './GridCard';

const meta: Meta<typeof GridCard> = {
  component: GridCard,
  title: 'Components/GridCard',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '320px' }}><Story /></div>],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'withTitle', 'static'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof GridCard>;

export const Default: Story = {
  args: {
    image: 'https://picsum.photos/400/300',
    title: 'Card title',
    description: 'Short description.',
  },
};

export const WithTitle: Story = {
  args: {
    image: 'https://picsum.photos/400/300',
    title: 'With title variant',
    description: 'Description text.',
    variant: 'withTitle',
    buttonLabel: 'View',
    onButtonClick: () => {},
  },
};

export const Static: Story = {
  args: {
    image: 'https://picsum.photos/400/300',
    title: 'Static card',
    variant: 'static',
    buttonLabel: 'Action',
    onButtonClick: () => {},
  },
};
