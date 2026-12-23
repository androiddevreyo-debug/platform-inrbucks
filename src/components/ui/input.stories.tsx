import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './input'

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: {
    placeholder: 'Search any brand, product, company...',
  },
}

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'complainant@example.com',
  },
}
