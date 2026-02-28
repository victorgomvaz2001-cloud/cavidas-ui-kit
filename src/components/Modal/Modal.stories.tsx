'use client';

import { useState, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from './Modal';
import { Button } from '../Button/Button';

const meta: Meta<typeof Modal> = {
  component: Modal,
  title: 'Components/Modal',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '480px', height: '480px' }}><Story /></div>],
  argTypes: {
    open: { control: false },
    onClose: { control: false },
  },
};

export default meta;

type Story = StoryObj<typeof Modal>;

function ModalWrapper({ title, children }: { title?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal open={open} onClose={() => setOpen(false)} title={title}>
        {children}
      </Modal>
    </>
  );
}

export const Default: Story = {
  render: () => (
    <ModalWrapper title="Modal title">
      <p>Modal content goes here.</p>
    </ModalWrapper>
  ),
};

export const WithoutTitle: Story = {
  render: () => (
    <ModalWrapper>
      <p>This modal has no title.</p>
    </ModalWrapper>
  ),
};
