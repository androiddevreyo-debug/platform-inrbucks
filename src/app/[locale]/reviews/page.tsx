import { Link } from '@/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MOCK_SUBMISSIONS } from '@/lib/data/mockData'
import { PlusCircle } from 'lucide-react'

export default function ReviewsFeedPage() {
  const reviews = MOCK_SUBMISSIONS.filter((s) => s.type === 'review')

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Consumer Reviews</h1>
          <p className="mt-1 text-sm text-slate-600">
            Genuine verified experiences and product reviews moderated by INRBucks.
          </p>
        </div>
        <Link href="/submit/review">
          <Button variant="primary" className="gap-2">
            <PlusCircle className="h-4 w-4" /> Write a Review
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {reviews.map((sub) => (
          <Card key={sub.id} className="border-slate-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge variant="positive">REVIEW</Badge>
                <span className="text-xs font-mono text-slate-400">{sub.referenceCode}</span>
              </div>
              <CardTitle className="mt-2 text-base font-bold text-slate-900">{sub.title}</CardTitle>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                <Link href={`/brands/${sub.brandSlug}`} className="hover:text-emerald-600">
                  {sub.brandName}
                </Link>
                <span>•</span>
                <span>{sub.location}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-700 leading-relaxed">"{sub.maskedContent}"</p>
              <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3">
                <span>By {sub.authorName}</span>
                <span>★ {sub.rating}.0 / 5.0</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
