'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ThumbsUp, Minus, ThumbsDown, AlertCircle } from 'lucide-react'

interface SentimentChartProps {
  positivePercentage: number
  neutralPercentage: number
  negativePercentage: number
  totalSubmissions: number
  averageRating?: number
  hasMinimumSample?: boolean
}

export function SentimentChart({
  positivePercentage,
  neutralPercentage,
  negativePercentage,
  totalSubmissions,
  averageRating = 0,
  hasMinimumSample = true,
}: SentimentChartProps) {
  if (!hasMinimumSample) {
    return (
      <Card className="border-amber-200 bg-amber-50/50">
        <CardContent className="flex items-center gap-3 p-6 text-amber-800">
          <AlertCircle className="h-5 w-5 flex-shrink-0 text-amber-600" />
          <p className="text-sm font-medium">
            Not enough verified consumer data to display a reliable sentiment overview (minimum 5 required). Total eligible submissions: {totalSubmissions}.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-slate-200">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">Consumer Sentiment Breakdown</CardTitle>
          <Badge variant="outline">{totalSubmissions} Verified Submissions</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Visual Multi-color Progress Bar */}
        <div className="space-y-2">
          <div className="flex h-4 w-full overflow-hidden rounded-full bg-slate-100 shadow-inner">
            <div
              style={{ width: `${positivePercentage}%` }}
              className="bg-emerald-500 transition-all duration-500"
              title={`Positive: ${positivePercentage}%`}
            />
            <div
              style={{ width: `${neutralPercentage}%` }}
              className="bg-amber-400 transition-all duration-500"
              title={`Neutral: ${neutralPercentage}%`}
            />
            <div
              style={{ width: `${negativePercentage}%` }}
              className="bg-rose-500 transition-all duration-500"
              title={`Negative: ${negativePercentage}%`}
            />
          </div>
        </div>

        {/* Breakdown Metric Cards */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg bg-emerald-50 p-3 border border-emerald-100">
            <div className="flex items-center justify-center gap-1 text-emerald-700 font-bold text-lg">
              <ThumbsUp className="h-4 w-4" />
              {positivePercentage}%
            </div>
            <p className="text-xs font-semibold text-emerald-800 mt-0.5">Positive</p>
          </div>

          <div className="rounded-lg bg-amber-50 p-3 border border-amber-100">
            <div className="flex items-center justify-center gap-1 text-amber-700 font-bold text-lg">
              <Minus className="h-4 w-4" />
              {neutralPercentage}%
            </div>
            <p className="text-xs font-semibold text-amber-800 mt-0.5">Neutral</p>
          </div>

          <div className="rounded-lg bg-rose-50 p-3 border border-rose-100">
            <div className="flex items-center justify-center gap-1 text-rose-700 font-bold text-lg">
              <ThumbsDown className="h-4 w-4" />
              {negativePercentage}%
            </div>
            <p className="text-xs font-semibold text-rose-800 mt-0.5">Negative</p>
          </div>
        </div>

        {averageRating > 0 && (
          <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-600">
            <span>Average Star Rating:</span>
            <span className="font-bold text-slate-900 text-sm">★ {averageRating} / 5.0</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
