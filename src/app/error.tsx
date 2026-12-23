'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ShieldAlert, Home, RefreshCw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('INRBucks Runtime Error:', error)
  }, [error])

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-xl items-center justify-center px-4 py-16">
      <Card className="w-full border-rose-200 text-center shadow-lg">
        <CardHeader className="space-y-3">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
            <ShieldAlert className="h-8 w-8" />
          </div>
          <CardTitle className="text-2xl font-extrabold text-slate-900">Oops! Something went wrong</CardTitle>
          <CardDescription className="text-sm text-slate-600">
            We encountered an unexpected error while processing your request. Our engineering team has been notified.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 pt-2">
          <Button onClick={() => reset()} variant="outline" className="w-full gap-2">
            <RefreshCw className="h-4 w-4" /> Try Again
          </Button>
          <Link href="/">
            <Button variant="primary" className="w-full gap-2">
              <Home className="h-4 w-4" /> Return to Homepage
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
