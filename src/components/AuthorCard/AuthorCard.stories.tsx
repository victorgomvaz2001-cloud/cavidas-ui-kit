import type { Meta, StoryObj } from '@storybook/react';
import { AuthorCard } from './AuthorCard';

const meta: Meta<typeof AuthorCard> = {
  component: AuthorCard,
  title: 'Components/AuthorCard',
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: '480px' }}><Story /></div>],
};

export default meta;

type Story = StoryObj<typeof AuthorCard>;

export const Default: Story = {
  args: {
    name: 'Jane Doe',
    position: 'Senior Writer',
    description: 'Jane writes about technology and design. Previously at Acme Corp.',
  },
};

export const WithAvatar: Story = {
  args: {
    name: 'John Smith',
    position: 'Editor',
    description: 'John has over 10 years of experience in content strategy.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  },
};

export const WithSocial: Story = {
  args: {
    name: 'Alex Rivera',
    position: 'Contributor',
    description: 'Alex covers open source and developer tools.',
    socialMedia: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      website: 'https://example.com',
    },
  },
};
