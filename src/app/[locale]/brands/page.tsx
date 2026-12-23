import { Link } from '@/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { MOCK_BRANDS } from '@/lib/data/mockData'
import { Search, Building2, CheckCircle2 } from 'lucide-react'

export default async function BrandsDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; category?: string }>
}) {
  const params = await searchParams
  const query = (params.query || '').toLowerCase()
  const categoryFilter = params.category || ''

  const filteredBrands = MOCK_BRANDS.filter((brand) => {
    const matchesQuery =
      !query ||
      brand.name.toLowerCase().includes(query) ||
      brand.industry.toLowerCase().includes(query) ||
      brand.category.toLowerCase().includes(query)

    const matchesCategory = !categoryFilter || brand.category.includes(categoryFilter)

    return matchesQuery && matchesCategory
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Explore Brands Directory</h1>
        <p className="mt-2 text-sm text-slate-600">
          Discover verified consumer experiences, ratings, and sentiment intelligence across Indian companies.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <Card className="border-slate-200">
        <CardContent className="p-6">
          <form method="GET" className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                name="query"
                defaultValue={query}
                placeholder="Search by brand name, industry, or service..."
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" variant="primary" className="w-full">
                Apply Search
              </Button>
              {query && (
                <Link href="/brands">
                  <Button variant="outline">Clear</Button>
                </Link>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Brand Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredBrands.map((brand) => {
          const total = brand.positiveCount + brand.neutralCount + brand.negativeCount
          const posPct = Math.round((brand.positiveCount / total) * 100)

          return (
            <Link key={brand.id} href={`/brands/${brand.slug}`}>
              <Card className="h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-md border-slate-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 font-bold text-slate-700 text-xl">
                      {brand.name[0]}
                    </div>
                    {brand.isVerified ? (
                      <Badge variant="positive" className="gap-1 text-[10px]">
                        <CheckCircle2 className="h-3 w-3" /> Verified
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-[10px]">Unverified</Badge>
                    )}
                  </div>
                  <CardTitle className="mt-4 text-lg font-bold text-slate-900">{brand.name}</CardTitle>
                  <CardDescription className="text-xs">{brand.category}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-xs text-slate-600 line-clamp-2">{brand.description}</p>
                  <div className="space-y-1.5 border-t border-slate-100 pt-3">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-600">Positive Sentiment:</span>
                      <span className="text-emerald-600 font-bold">{posPct}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div style={{ width: `${posPct}%` }} className="h-full bg-emerald-500" />
                    </div>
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
    </div>
  )
}
