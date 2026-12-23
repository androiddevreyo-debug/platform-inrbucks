import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AlertCircle, Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[75vh] max-w-xl items-center justify-center px-4 py-16">
      <Card className="w-full border-slate-200 text-center shadow-lg">
        <CardHeader className="space-y-3">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
            <AlertCircle className="h-8 w-8" />
          </div>
          <CardTitle className="text-2xl font-extrabold text-slate-900">Page Under Development or Not Found</CardTitle>
          <CardDescription className="text-sm text-slate-600">
            The page you are looking for is currently being updated or has not been published yet.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 pt-2">
          <Link href="/">
            <Button variant="primary" className="w-full gap-2">
              <Home className="h-4 w-4" /> Return to Homepage
            </Button>
          </Link>
          <Link href="/brands">
            <Button variant="outline" className="w-full gap-2">
              <ArrowLeft className="h-4 w-4" /> Explore Brands Directory
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
