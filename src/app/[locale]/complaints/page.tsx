import { Link } from '@/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MOCK_SUBMISSIONS } from '@/lib/data/mockData'
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react'

export default function ComplaintsFeedPage() {
  const complaints = MOCK_SUBMISSIONS.filter((s) => s.type === 'complaint')

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Public Complaints Tracker</h1>
          <p className="mt-1 text-sm text-slate-600">
            Track accountability, brand resolution progress, and verified consumer complaint records.
          </p>
        </div>
        <Link href="/submit/complaint">
          <Button variant="danger" className="gap-2">
            <AlertCircle className="h-4 w-4" /> Raise a Complaint
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {complaints.map((sub) => (
          <Card key={sub.id} className="border-slate-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge variant="negative">COMPLAINT</Badge>
                <div className="flex items-center gap-2">
                  {sub.isResolved ? (
                    <Badge variant="positive" className="gap-1 text-[10px]">
                      <CheckCircle2 className="h-3 w-3" /> Resolved
                    </Badge>
                  ) : (
                    <Badge variant="neutral" className="gap-1 text-[10px]">
                      <Clock className="h-3 w-3" /> Under Resolution
                    </Badge>
                  )}
                  <span className="text-xs font-mono text-slate-400">{sub.referenceCode}</span>
                </div>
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
                <span>Rating: ★ {sub.rating}.0 / 5.0</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
