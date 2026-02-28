import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Table } from './Table';

const meta: Meta<typeof Table.Root> = {
  component: Table.Root,
  title: 'Components/Table',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '720px' }}><Story /></div>],
  argTypes: {
    variant: { control: 'select', options: ['line', 'outline'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    striped: { control: 'boolean' },
    interactive: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof Table.Root>;

const SimpleTable = (props: ComponentProps<typeof Table.Root>) => (
  <Table.ScrollArea>
    <Table.Root {...props}>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Role</Table.ColumnHeader>
          <Table.ColumnHeader>Status</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Alice</Table.Cell>
          <Table.Cell>Admin</Table.Cell>
          <Table.Cell>Active</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Bob</Table.Cell>
          <Table.Cell>Editor</Table.Cell>
          <Table.Cell>Active</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Carol</Table.Cell>
          <Table.Cell>Viewer</Table.Cell>
          <Table.Cell>Pending</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  </Table.ScrollArea>
);

export const Default: Story = {
  render: (args) => <SimpleTable {...args} />,
  args: {},
};

export const Outline: Story = {
  render: (args) => <SimpleTable {...args} />,
  args: { variant: 'outline' },
};

export const Striped: Story = {
  render: (args) => <SimpleTable {...args} />,
  args: { striped: true },
};

export const Small: Story = {
  render: (args) => <SimpleTable {...args} />,
  args: { size: 'sm' },
};

export const Interactive: Story = {
  render: (args) => <SimpleTable {...args} />,
  args: { interactive: true },
};
