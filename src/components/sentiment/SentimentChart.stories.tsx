import type { Meta, StoryObj } from '@storybook/react'
import { SentimentChart } from './SentimentChart'

const meta: Meta<typeof SentimentChart> = {
  title: 'Domain/SentimentChart',
  component: SentimentChart,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof SentimentChart>

export const HighPositive: Story = {
  args: {
    positivePercentage: 75,
    neutralPercentage: 15,
    negativePercentage: 10,
    totalSubmissions: 340,
    averageRating: 4.4,
    hasMinimumSample: true,
  },
}

export const MixedSentiment: Story = {
  args: {
    positivePercentage: 45,
    neutralPercentage: 25,
    negativePercentage: 30,
    totalSubmissions: 120,
    averageRating: 3.2,
    hasMinimumSample: true,
  },
}

export const BelowSampleThreshold: Story = {
  args: {
    positivePercentage: 100,
    neutralPercentage: 0,
    negativePercentage: 0,
    totalSubmissions: 3,
    hasMinimumSample: false,
  },
}
