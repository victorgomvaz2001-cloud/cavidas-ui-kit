import type { Meta, StoryObj } from '@storybook/react';
import { EmptyState } from './EmptyState';
import { Button } from '../Button/Button';

const meta: Meta<typeof EmptyState> = {
  component: EmptyState,
  title: 'Components/EmptyState',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '480px' }}><Story /></div>],
  argTypes: {
    icon: {
      control: 'select',
      options: ['search', 'inbox', 'file', 'users', 'folder', 'database', 'star', 'cart', 'notification', 'settings'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {
  args: {
    title: 'No results found',
    description: 'Try adjusting your search or filters.',
  },
};

export const Search: Story = {
  args: {
    icon: 'search',
    title: 'No results',
    description: 'No items match your search.',
  },
};

export const Inbox: Story = {
  args: {
    icon: 'inbox',
    title: 'No messages',
    description: 'Your inbox is empty.',
  },
};

export const WithAction: Story = {
  args: {
    icon: 'file',
    title: 'No documents',
    description: 'Upload or create your first document.',
    children: <Button variant="primary">Create document</Button>,
  },
};
