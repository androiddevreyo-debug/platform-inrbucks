import { notFound } from 'next/navigation'
import { Link } from '@/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SentimentChart } from '@/components/sentiment/SentimentChart'
import { MOCK_BRANDS, MOCK_SUBMISSIONS } from '@/lib/data/mockData'
import { calculateBrandSentiment } from '@/lib/sentiment/sentimentAnalyzer'
import { CheckCircle2, Globe, Building, PlusCircle, AlertCircle } from 'lucide-react'

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const brand = MOCK_BRANDS.find((b) => b.slug === slug)

  if (!brand) {
    notFound()
  }

  const brandSubmissions = MOCK_SUBMISSIONS.filter((s) => s.brandSlug === slug)

  // Combine mock sentiment counts
  const rawSubmissionsForStats = [
    ...Array(brand.positiveCount).fill({ sentiment: 'positive', rating: 5, status: 'published' }),
    ...Array(brand.neutralCount).fill({ sentiment: 'neutral', rating: 3, status: 'published' }),
    ...Array(brand.negativeCount).fill({ sentiment: 'negative', rating: 1, status: 'published' }),
  ]

  const stats = calculateBrandSentiment(rawSubmissionsForStats)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Header Banner */}
      <Card className="border-slate-200">
        <CardContent className="p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-white font-black text-2xl shadow-md">
                {brand.name[0]}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-extrabold text-slate-900">{brand.name}</h1>
                  {brand.isVerified && (
                    <Badge variant="positive" className="gap-1 text-xs">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Verified Brand
                    </Badge>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  {brand.category} • {brand.industry}
                </p>
                <div className="mt-2 flex items-center gap-4 text-xs text-slate-600">
                  <a
                    href={brand.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-emerald-600 hover:underline"
                  >
                    <Globe className="h-3.5 w-3.5" /> {brand.websiteUrl}
                  </a>
                  <span className="flex items-center gap-1">
                    <Building className="h-3.5 w-3.5 text-slate-400" /> India
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href={`/submit/review?brand=${brand.slug}`}>
                <Button variant="primary" className="gap-2">
                  <PlusCircle className="h-4 w-4" /> Write a Review
                </Button>
              </Link>
              <Link href={`/submit/complaint?brand=${brand.slug}`}>
                <Button variant="danger" className="gap-2">
                  <AlertCircle className="h-4 w-4" /> Raise a Complaint
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grid: Sentiment Chart & Brand Info */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SentimentChart
            positivePercentage={stats.positivePercentage}
            neutralPercentage={stats.neutralPercentage}
            negativePercentage={stats.negativePercentage}
            totalSubmissions={stats.totalEligibleCount}
            averageRating={stats.averageRating}
            hasMinimumSample={stats.hasMinimumSample}
          />
        </div>

        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-base font-bold">Brand Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-slate-600">
            <p>{brand.description}</p>
            <div className="border-t border-slate-100 pt-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Editorial Status:</span>
                <span className="font-semibold text-slate-900">Independent Tracking</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Data Eligibility:</span>
                <span className="font-semibold text-slate-900">100% Moderated</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Submissions Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Consumer Submissions for {brand.name}</h2>
        {brandSubmissions.length === 0 ? (
          <Card className="p-8 text-center text-slate-500 text-sm">
            No public submissions yet for this brand. Be the first to share your experience!
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {brandSubmissions.map((sub) => (
              <Card key={sub.id} className="border-slate-200">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge variant={sub.type === 'complaint' ? 'negative' : 'positive'}>
                      {sub.type.toUpperCase()}
                    </Badge>
                    <span className="text-xs font-mono text-slate-400">{sub.referenceCode}</span>
                  </div>
                  <CardTitle className="mt-2 text-base font-bold text-slate-900">{sub.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-xs text-slate-700 leading-relaxed">"{sub.maskedContent}"</p>
                  <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3">
                    <span>By {sub.authorName}</span>
                    <span>★ {sub.rating}.0 / 5</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
