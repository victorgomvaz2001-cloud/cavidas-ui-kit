import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from './Alert';

const meta: Meta<typeof Alert> = {
  component: Alert,
  title: 'Components/Alert',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '480px' }}><Story /></div>],
  argTypes: {
    status: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    status: 'info',
    title: 'Info',
    children: 'This is an informational message.',
  },
};

export const Success: Story = {
  args: {
    status: 'success',
    title: 'Success',
    children: 'Operation completed successfully.',
  },
};

export const Warning: Story = {
  args: {
    status: 'warning',
    title: 'Warning',
    children: 'Please review before continuing.',
  },
};

export const Error: Story = {
  args: {
    status: 'error',
    title: 'Error',
    children: 'Something went wrong.',
  },
};

export const WithCloseButton: Story = {
  args: {
    status: 'info',
    title: 'Dismissible',
    children: 'This alert can be closed.',
    onClose: () => {},
  },
};

export const TitleOnly: Story = {
  args: {
    status: 'info',
    title: 'Title only',
  },
};
