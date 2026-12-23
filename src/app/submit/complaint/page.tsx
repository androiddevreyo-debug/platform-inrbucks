'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { MOCK_BRANDS } from '@/lib/data/mockData'
import { CheckCircle2, AlertCircle } from 'lucide-react'

export default function SubmitComplaintPage() {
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
      type: 'complaint',
      brandSlug: formData.get('brandSlug'),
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
      if (!res.ok) throw new Error(json.error || 'Failed to submit complaint')

      setSubmittedRef(json.referenceCode || 'INRB-2025-CMP')
    } catch (err: any) {
      setError(err.message || 'Submission error')
    } finally {
      setLoading(false)
    }
  }

  if (submittedRef) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-rose-600">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">Complaint Registered!</h1>
        <p className="text-slate-600">
          Your complaint reference has been generated and dispatched to the moderation queue.
        </p>
        <Card className="border-rose-200 bg-rose-50/50 p-6">
          <p className="text-xs font-semibold text-rose-800 uppercase tracking-wider">Complaint Reference Code</p>
          <p className="mt-1 font-mono text-2xl font-bold text-rose-950">{submittedRef}</p>
          <Badge variant="neutral" className="mt-3">Status: Under Moderation</Badge>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <AlertCircle className="h-7 w-7 text-rose-600" />
          Raise a Consumer Complaint
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Register unresolved service failures or product disputes for independent brand accountability.
        </p>
      </div>

      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg">Complaint Details</CardTitle>
          <CardDescription>All complaints undergo profanity filtering & risk assessment prior to public publishing.</CardDescription>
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
                className="flex h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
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
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Complaint Title *</label>
              <Input name="title" placeholder="Summarise the core issue or service failure..." required />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Detailed Issue Explanation *</label>
              <Textarea
                name="content"
                placeholder="Explain what went wrong, transaction details, company responses received, and your desired resolution..."
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Severity Rating (1 = Worst)</label>
                <select
                  name="rating"
                  className="flex h-10 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  defaultValue="1"
                >
                  <option value="1">★ ☆ ☆ ☆ ☆ (1 - Severe Issue)</option>
                  <option value="2">★ ★ ☆ ☆ ☆ (2 - Significant Problem)</option>
                  <option value="3">★ ★ ★ ☆ ☆ (3 - Moderate Issue)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Location</label>
                <Input name="location" placeholder="e.g. Bengaluru, KA" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-slate-100 pt-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Complainant Name *</label>
                <Input name="authorName" placeholder="Full Name" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1 block">Email (Kept Confidential) *</label>
                <Input name="authorEmail" type="email" placeholder="email@example.com" required />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input type="checkbox" id="consent-cmp" required className="rounded border-slate-300 text-rose-600 focus:ring-rose-500" />
              <label htmlFor="consent-cmp" className="text-xs text-slate-600">
                I declare this complaint is accurate and agree to INRBucks terms.
              </label>
            </div>

            <Button type="submit" variant="danger" className="w-full" disabled={loading}>
              {loading ? 'Registering...' : 'Register Complaint for Moderation'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
