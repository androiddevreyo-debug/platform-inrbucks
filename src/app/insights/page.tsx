import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { SentimentChart } from '@/components/sentiment/SentimentChart'
import { BarChart3, TrendingUp, ShieldAlert, Award } from 'lucide-react'

export default function InsightsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
          <BarChart3 className="h-8 w-8 text-emerald-600" />
          Consumer Sentiment Intelligence Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Aggregated sentiment analytics across major consumer industries in India. Based strictly on eligible approved submissions.
        </p>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs">Industry Net Sentiment</CardDescription>
            <CardTitle className="text-2xl font-bold text-emerald-600">+64.2%</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-500">Positive trend in Consumer Electronics & Tech</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs">Brand Response Rate</CardDescription>
            <CardTitle className="text-2xl font-bold text-slate-900">78.5%</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-500">Complaints acknowledged within 48 hours</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs">Complaint Resolution Rate</CardDescription>
            <CardTitle className="text-2xl font-bold text-sky-600">62.0%</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-500">Confirmed resolved by consumers</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs">Profanity Filtered Submissions</CardDescription>
            <CardTitle className="text-2xl font-bold text-amber-600">100%</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-slate-500">Sanitised by multilingual moderation engine</p>
          </CardContent>
        </Card>
      </div>

      {/* Industry Sentiment Breakdown */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-900">Industry Sentiment Breakdown</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-700">Electronics & Consumer Tech</h3>
            <SentimentChart
              positivePercentage={74}
              neutralPercentage={16}
              negativePercentage={10}
              totalSubmissions={320}
              averageRating={4.3}
            />
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-700">Banking & Digital Payments</h3>
            <SentimentChart
              positivePercentage={58}
              neutralPercentage={22}
              negativePercentage={20}
              totalSubmissions={215}
              averageRating={3.8}
            />
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-700">Travel & Airlines</h3>
            <SentimentChart
              positivePercentage={42}
              neutralPercentage={18}
              negativePercentage={40}
              totalSubmissions={185}
              averageRating={2.9}
            />
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-700">Automobiles & Electric Vehicles</h3>
            <SentimentChart
              positivePercentage={81}
              neutralPercentage={11}
              negativePercentage={8}
              totalSubmissions={140}
              averageRating={4.4}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
