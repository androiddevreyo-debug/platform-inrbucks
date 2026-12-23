'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { MOCK_BRANDS } from '@/lib/data/mockData'
import { CheckCircle2, ShieldCheck, PlusCircle, AlertCircle } from 'lucide-react'

export default function SubmitReviewPage() {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const data = {
      title: formData.get('title'),
      content: formData.get('content'),
      type: 'review',
      brandSlug: formData.get('brandSlug'),
      brandName: formData.get('brandName'),
      rating: Number(formData.get('rating')),
      location: formData.get('location'),
      authorName: formData.get('authorName'),
      authorEmail: formData.get('authorEmail'),
    }

    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Failed to submit review')

      setSubmittedRef(json.referenceCode || 'INRB-2025-REF')
    } catch (err: any) {
      setError(err.message || 'Submission error')
    } finally {
      setLoading(false)
    }
  }

  if (submittedRef) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">Submission Received!</h1>
        <p className="text-slate-600">
          Your review has been securely saved and sent to the independent moderation queue.
        </p>
        <Card className="border-emerald-200 bg-emerald-50/50 p-6">
          <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">Your Reference Number</p>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald-950">{submittedRef}</p>
          <Badge variant="neutral" className="mt-3">Status: Under Moderation</Badge>
        </Card>
        <p className="text-xs text-slate-500">
          Once reviewed and approved by our moderation team, your profanity-masked submission will appear publicly on the brand's profile.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <PlusCircle className="h-7 w-7 text-emerald-600" />
          Write a Consumer Review
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Share your experience to help fellow consumers and encourage brand accountability.
        </p>
      </div>

      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Review Details</CardTitle>
          <CardDescription>All submissions undergo pre-publication moderation and profanity filtering.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700 border border-rose-200">
                {error}
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Brand / Company *</label>
              <select
                name="brandSlug"
                className="flex h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              >
                <option value="">Select a brand...</option>
                {MOCK_BRANDS.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name} ({b.category})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Review Headline *</label>
              <Input name="title" placeholder="Summarise your overall experience..." required />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Detailed Experience *</label>
              <Textarea
                name="content"
                placeholder="Describe product quality, delivery, customer service, or value for money..."
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Star Rating (1 to 5) *</label>
                <select
                  name="rating"
                  className="flex h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  defaultValue="5"
                >
                  <option value="5">★ ★ ★ ★ ★ (5 - Excellent)</option>
                  <option value="4">★ ★ ★ ★ ☆ (4 - Good)</option>
                  <option value="3">★ ★ ★ ☆ ☆ (3 - Average)</option>
                  <option value="2">★ ★ ☆ ☆ ☆ (2 - Poor)</option>
                  <option value="1">★ ☆ ☆ ☆ ☆ (1 - Terrible)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Location (City/State)</label>
                <Input name="location" placeholder="e.g. Mumbai, MH" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-slate-100 pt-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Your Name *</label>
                <Input name="authorName" placeholder="Full Name" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Email Address (Kept Private) *</label>
                <Input name="authorEmail" type="email" placeholder="email@example.com" required />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input type="checkbox" id="consent" required className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
              <label htmlFor="consent" className="text-xs text-slate-600">
                I declare this is a genuine personal experience and agree to INRBucks terms.
              </label>
            </div>

            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Review for Moderation'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
