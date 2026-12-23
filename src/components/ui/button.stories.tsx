import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './button'
import { PlusCircle, AlertCircle } from 'lucide-react'

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Write a Review',
  },
}

export const Danger: Story = {
  args: {
    variant: 'danger',
    children: 'Raise a Complaint',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Admin Dashboard',
  },
}

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Explore Brands',
  },
}

export const WithIcon: Story = {
  render: () => (
    <div className="flex gap-4">
      <Button variant="primary" className="gap-2">
        <PlusCircle className="h-4 w-4" />
        Write Review
      </Button>
      <Button variant="danger" className="gap-2">
        <AlertCircle className="h-4 w-4" />
        Raise Complaint
      </Button>
    </div>
  ),
}
