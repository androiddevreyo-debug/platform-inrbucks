import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './badge'

const meta: Meta<typeof Badge> = {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['positive', 'neutral', 'negative', 'info', 'outline'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Positive: Story = {
  args: {
    variant: 'positive',
    children: 'Positive Sentiment (75%)',
  },
}

export const Neutral: Story = {
  args: {
    variant: 'neutral',
    children: 'Under Moderation',
  },
}

export const Negative: Story = {
  args: {
    variant: 'negative',
    children: 'COMPLAINT',
  },
}

export const VerifiedBrand: Story = {
  args: {
    variant: 'positive',
    children: '✓ Verified Brand',
  },
}
