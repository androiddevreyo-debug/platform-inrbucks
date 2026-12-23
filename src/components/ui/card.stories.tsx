import type { Meta, StoryObj } from '@storybook/react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './card'
import { Badge } from './badge'
import { Button } from './button'

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Card>

export const BrandCard: Story = {
  render: () => (
    <Card className="max-w-md border-slate-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white font-bold text-lg">
            T
          </div>
          <Badge variant="positive">Verified</Badge>
        </div>
        <CardTitle className="mt-3 text-lg font-bold">TechKart India</CardTitle>
        <CardDescription>Electronics & E-commerce</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-xs text-slate-600">Leading consumer tech retailer with 4.3 star average rating.</p>
        <div className="flex justify-between text-xs font-semibold">
          <span>Positive Sentiment:</span>
          <span className="text-emerald-600 font-bold">78%</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" className="w-full">
          View Profile
        </Button>
      </CardFooter>
    </Card>
  ),
}
