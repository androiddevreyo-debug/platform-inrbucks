import { NextResponse } from 'next/server'
import { MOCK_BRANDS } from '@/lib/data/mockData'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category')
  const query = searchParams.get('query')

  let results = MOCK_BRANDS

  if (category) {
    results = results.filter((b) => b.category.toLowerCase().includes(category.toLowerCase()))
  }

  if (query) {
    results = results.filter(
      (b) =>
        b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.industry.toLowerCase().includes(query.toLowerCase())
    )
  }

  return NextResponse.json({
    success: true,
    count: results.length,
    data: results,
  })
}
