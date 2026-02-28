import type { Meta, StoryObj } from '@storybook/react';
import { RichTextEditor } from './RichTextEditor';

const meta: Meta<typeof RichTextEditor> = {
  component: RichTextEditor,
  title: 'Components/RichTextEditor',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '720px' }}><Story /></div>],
  argTypes: {
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<typeof RichTextEditor>;

export const Default: Story = {
  args: {
    placeholder: 'Start writing...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Content',
    placeholder: 'Write your content here.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Content',
    placeholder: 'Start writing...',
    error: 'This field is required',
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled editor',
    disabled: true,
  },
};
