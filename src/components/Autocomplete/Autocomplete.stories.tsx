import type { Meta, StoryObj } from '@storybook/react';
import { Autocomplete } from './Autocomplete';

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'apricot', label: 'Apricot' },
  { value: 'banana', label: 'Banana' },
  { value: 'berry', label: 'Berry' },
  { value: 'mango', label: 'Mango' },
  { value: 'orange', label: 'Orange' },
];

const meta: Meta<typeof Autocomplete> = {
  component: Autocomplete,
  title: 'Components/Autocomplete',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '480px' }}><Story /></div>],
  argTypes: {
    disabled: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof Autocomplete>;

export const Default: Story = {
  args: {
    options,
    placeholder: 'Search fruits...',
  },
};

export const WithLabel: Story = {
  args: {
    options,
    label: 'Fruit',
    placeholder: 'Type to filter...',
  },
};

export const WithError: Story = {
  args: {
    options,
    label: 'Fruit',
    placeholder: 'Select...',
    error: 'Please select a valid option',
  },
};

export const Disabled: Story = {
  args: {
    options,
    placeholder: 'Disabled',
    disabled: true,
  },
};
