import { useTranslations } from 'next-intl'
import { Link } from '@/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { SentimentChart } from '@/components/sentiment/SentimentChart'
import { MOCK_BRANDS, MOCK_SUBMISSIONS } from '@/lib/data/mockData'
import {
  Search,
  PlusCircle,
  AlertCircle,
  ShieldCheck,
  TrendingUp,
  Building2,
  Lock,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Landmark,
  Car,
  Plane,
  ShoppingBag,
  Hospital,
} from 'lucide-react'

export default function HomePage() {
  const t = useTranslations('Home')

  const categories = [
    { name: 'Electronics & Tech', icon: Smartphone, count: 320 },
    { name: 'Banking & Fintech', icon: Landmark, count: 215 },
    { name: 'Automobiles & EVs', icon: Car, count: 140 },
    { name: 'Travel & Airlines', icon: Plane, count: 185 },
    { name: 'E-commerce & Retail', icon: ShoppingBag, count: 410 },
    { name: 'Healthcare Services', icon: Hospital, count: 95 },
  ]

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 py-20 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            Independent Consumer Reputation & Sentiment Platform
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t('title')}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300 sm:text-xl">
            {t('subtitle')}
          </p>

          {/* Search Box */}
          <div className="mx-auto mt-8 max-w-2xl">
            <form action="/brands" method="GET" className="relative flex items-center">
              <Search className="absolute left-4 h-5 w-5 text-slate-400" />
              <Input
                name="query"
                placeholder={t('searchPlaceholder')}
                className="h-14 pl-12 pr-32 text-base rounded-2xl border-slate-700 bg-slate-800/90 text-white placeholder:text-slate-400 focus-visible:ring-emerald-500 shadow-xl"
              />
              <Button type="submit" variant="primary" size="lg" className="absolute right-2 rounded-xl">
                Search
              </Button>
            </form>
          </div>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/submit/review">
              <Button variant="primary" size="lg" className="gap-2 shadow-lg shadow-emerald-900/30">
                <PlusCircle className="h-5 w-5" />
                {t('writeReview')}
              </Button>
            </Link>
            <Link href="/submit/complaint">
              <Button variant="danger" size="lg" className="gap-2 shadow-lg shadow-rose-900/30">
                <AlertCircle className="h-5 w-5" />
                {t('raiseComplaint')}
              </Button>
            </Link>
            <Link href="/brands">
              <Button variant="outline" size="lg" className="gap-2 border-slate-700 bg-slate-800 text-white hover:bg-slate-700">
                <Building2 className="h-5 w-5 text-slate-400" />
                {t('exploreBrands')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Trending Brands */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-emerald-600" />
              {t('trendingBrands')}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{t('trendingSubtitle')}</p>
          </div>
          <Link href="/brands" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
            View All Brands <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MOCK_BRANDS.map((brand) => {
            const total = brand.positiveCount + brand.neutralCount + brand.negativeCount
            const posPct = Math.round((brand.positiveCount / total) * 100)
            return (
              <Link key={brand.id} href={`/brands/${brand.slug}`}>
                <Card className="h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-md border-slate-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 font-bold text-slate-700 text-lg">
                        {brand.name[0]}
                      </div>
                      {brand.isVerified && (
                        <Badge variant="positive" className="gap-1 text-[10px]">
                          <CheckCircle2 className="h-3 w-3" /> Verified
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="mt-3 text-lg font-bold">{brand.name}</CardTitle>
                    <CardDescription className="text-xs">{brand.category}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <span>Positive Sentiment:</span>
                      <span className="text-emerald-600 font-bold">{posPct}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div style={{ width: `${posPct}%` }} className="h-full bg-emerald-500" />
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                      <span>★ {brand.averageRating} / 5.0</span>
                      <span>{total} submissions</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 3. Platform Sentiment Overview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1 space-y-4">
            <Badge variant="info">Platform Intelligence</Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Real-time Indian Consumer Sentiment
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              INRBucks aggregates verified consumer reviews and complaint resolutions across technology, fintech, automotive, and retail sectors.
            </p>
            <div className="pt-2">
              <Link href="/insights">
                <Button variant="outline" className="gap-2">
                  View Full Insights &rarr;
                </Button>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-2">
            <SentimentChart
              positivePercentage={65}
              neutralPercentage={20}
              negativePercentage={15}
              totalSubmissions={472}
              averageRating={4.1}
            />
          </div>
        </div>
      </section>

      {/* 4. Latest Approved Consumer Experiences */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">{t('recentExperiences')}</h2>
            <p className="mt-1 text-sm text-slate-500">{t('recentSubtitle')}</p>
          </div>
          <Link href="/reviews" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
            Browse All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {MOCK_SUBMISSIONS.map((sub) => (
            <Card key={sub.id} className="border-slate-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant={sub.type === 'complaint' ? 'negative' : 'positive'}>
                    {sub.type.toUpperCase()}
                  </Badge>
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
                <p className="text-sm text-slate-700 line-clamp-2 leading-relaxed">
                  "{sub.maskedContent}"
                </p>
                <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3">
                  <span>By {sub.authorName}</span>
                  <div className="flex items-center gap-3">
                    {sub.type === 'complaint' && (
                      <span className={sub.isResolved ? 'text-emerald-600 font-semibold' : 'text-amber-600 font-semibold'}>
                        {sub.isResolved ? '✓ Resolved' : '• Under Review'}
                      </span>
                    )}
                    <span>★ {sub.rating}.0 / 5</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 5. Categories Navigation */}
      <section className="bg-slate-100 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">{t('categoriesTitle')}</h2>
            <p className="mt-1 text-sm text-slate-500">Discover consumer experiences across key Indian industries</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((cat, i) => {
              const IconComp = cat.icon
              return (
                <Link key={i} href={`/brands?category=${encodeURIComponent(cat.name)}`}>
                  <Card className="h-full text-center transition-all duration-200 hover:border-emerald-500 hover:shadow-sm">
                    <CardContent className="flex flex-col items-center justify-center p-6 space-y-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <IconComp className="h-6 w-6" />
                      </div>
                      <span className="text-sm font-semibold text-slate-900">{cat.name}</span>
                      <span className="text-xs text-slate-400">{cat.count} Brands</span>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Trust & Moderation Assurance Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card className="border-emerald-200 bg-gradient-to-br from-emerald-900 to-slate-900 text-white">
          <CardContent className="grid grid-cols-1 gap-8 p-8 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Editorial Independence</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Paid advertisers can NEVER delete negative reviews, modify ratings, or influence sentiment scores.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                <Lock className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Profanity & Risk Filter</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Automated multilingual filtering masks offensive language while preserving legitimate consumer criticism.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Statutory Compliance</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Full compliance with India's Information Technology Rules 2021 and Digital Personal Data Protection Act 2023.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
