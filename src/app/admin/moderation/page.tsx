'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { maskProfanity, detectRiskFlags } from '@/lib/moderation/profanityFilter'
import { analyzeSentiment } from '@/lib/sentiment/sentimentAnalyzer'
import { ShieldCheck, CheckCircle2, XCircle, AlertTriangle, Eye, Lock } from 'lucide-react'

interface QueueItem {
  id: string
  referenceCode: string
  title: string
  content: string // PRIVATE
  type: 'review' | 'complaint' | 'feedback'
  brandName: string
  rating: number
  authorEmail: string
  createdAt: string
  status: 'submitted' | 'under_moderation' | 'approved' | 'rejected'
}

const INITIAL_QUEUE: QueueItem[] = [
  {
    id: 'mod-1',
    referenceCode: 'INRB-2025-9921',
    title: 'Worst experience with late flight delivery',
    content: 'The staff was fucking useless and delayed my luggage by 3 hours. Call me at 9876543210 for proof.',
    type: 'complaint',
    brandName: 'AeroLuxe Airlines',
    rating: 1,
    authorEmail: 'user1@example.com',
    createdAt: '2025-02-12 10:15 AM',
    status: 'under_moderation',
  },
  {
    id: 'mod-2',
    referenceCode: 'INRB-2025-9922',
    title: 'Excellent UPI transaction speed and clean UI',
    content: 'Superb app interface! Payment cleared instantly with great cashback rewards.',
    type: 'review',
    brandName: 'SpeedyPay Digital',
    rating: 5,
    authorEmail: 'user2@example.com',
    createdAt: '2025-02-12 11:30 AM',
    status: 'under_moderation',
  },
]

export default function AdminModerationPage() {
  const [queue, setQueue] = useState<QueueItem[]>(INITIAL_QUEUE)
  const [activeItem, setActiveItem] = useState<QueueItem | null>(INITIAL_QUEUE[0])

  const handleAction = async (id: string, newStatus: 'approved' | 'rejected') => {
    try {
      await fetch(`/api/admin/moderation/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: newStatus }),
      })

      setQueue((prev) => prev.map((q) => (q.id === id ? { ...q, status: newStatus } : q)))
      if (activeItem?.id === id) {
        const remaining = queue.filter((q) => q.id !== id)
        setActiveItem(remaining[0] || null)
      }
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 mb-1">
            <ShieldCheck className="h-4 w-4" /> Admin & Moderator Console
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Editorial Moderation Queue
          </h1>
        </div>
        <Badge variant="info" className="text-xs">
          {queue.filter((q) => q.status === 'under_moderation').length} Pending Review
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left: Submissions List */}
        <div className="space-y-4 lg:col-span-1">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Pending Items</h3>
          {queue.length === 0 ? (
            <Card className="p-6 text-center text-xs text-slate-500">No items pending in queue.</Card>
          ) : (
            queue.map((item) => (
              <Card
                key={item.id}
                onClick={() => setActiveItem(item)}
                className={`cursor-pointer transition-all border-slate-200 ${
                  activeItem?.id === item.id ? 'ring-2 ring-emerald-500 bg-emerald-50/20' : 'hover:border-slate-300'
                }`}
              >
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500">{item.referenceCode}</span>
                    <Badge variant={item.status === 'approved' ? 'positive' : item.status === 'rejected' ? 'negative' : 'neutral'}>
                      {item.status.toUpperCase()}
                    </Badge>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 line-clamp-1">{item.title}</h4>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>{item.brandName}</span>
                    <span>★ {item.rating}.0</span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Right: Inspection & Comparison Drawer */}
        <div className="lg:col-span-2">
          {activeItem ? (
            <Card className="border-slate-200 shadow-sm space-y-6 p-6">
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant={activeItem.type === 'complaint' ? 'negative' : 'positive'}>
                      {activeItem.type.toUpperCase()}
                    </Badge>
                    <span className="font-mono text-xs text-slate-400">{activeItem.referenceCode}</span>
                  </div>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">{activeItem.title}</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Submitted for <strong>{activeItem.brandName}</strong> on {activeItem.createdAt}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => handleAction(activeItem.id, 'approved')}
                    variant="primary"
                    size="sm"
                    className="gap-1.5"
                  >
                    <CheckCircle2 className="h-4 w-4" /> Approve & Publish
                  </Button>
                  <Button
                    onClick={() => handleAction(activeItem.id, 'rejected')}
                    variant="danger"
                    size="sm"
                    className="gap-1.5"
                  >
                    <XCircle className="h-4 w-4" /> Reject
                  </Button>
                </div>
              </div>

              {/* Side-by-side Text Inspection */}
              {(() => {
                const maskRes = maskProfanity(activeItem.content)
                const riskFlags = detectRiskFlags(activeItem.content)
                const sentRes = analyzeSentiment(activeItem.content, activeItem.rating)

                return (
                  <div className="space-y-6">
                    {/* Risk Flags Warning */}
                    {riskFlags.length > 0 && (
                      <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-2">
                        <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
                          <AlertTriangle className="h-4 w-4 text-amber-600" />
                          Risk Flags Detected ({riskFlags.length})
                        </div>
                        <ul className="list-disc list-inside text-xs text-amber-800 space-y-1">
                          {riskFlags.map((flag, idx) => (
                            <li key={idx}>
                              <strong>[{flag.category.toUpperCase()}]:</strong> {flag.reason}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Content Comparison */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {/* Original (Private) */}
                      <div className="space-y-2 rounded-xl bg-rose-50/50 border border-rose-200 p-4">
                        <div className="flex items-center justify-between text-xs font-bold text-rose-900">
                          <span className="flex items-center gap-1">
                            <Lock className="h-3.5 w-3.5 text-rose-600" /> Original Text (Private / Admin Only)
                          </span>
                        </div>
                        <p className="text-xs text-rose-950 leading-relaxed font-mono whitespace-pre-wrap">
                          {activeItem.content}
                        </p>
                      </div>

                      {/* Masked (Public Preview) */}
                      <div className="space-y-2 rounded-xl bg-emerald-50/50 border border-emerald-200 p-4">
                        <div className="flex items-center justify-between text-xs font-bold text-emerald-900">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3.5 w-3.5 text-emerald-600" /> Masked Version (Public Preview)
                          </span>
                          {maskRes.hasProfanity && (
                            <Badge variant="neutral" className="text-[10px]">
                              {maskRes.maskedWordsCount} Masked Words
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-emerald-950 leading-relaxed whitespace-pre-wrap">
                          "{maskRes.maskedText}"
                        </p>
                      </div>
                    </div>

                    {/* Telemetry Summary */}
                    <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 p-4 text-xs text-slate-700">
                      <div>
                        <span>Automated Sentiment: </span>
                        <strong className="capitalize text-slate-900">{sentRes.sentiment}</strong> (Score: {sentRes.score})
                      </div>
                      <div>
                        <span>Author Email (Private): </span>
                        <strong className="text-slate-900">{activeItem.authorEmail}</strong>
                      </div>
                    </div>
                  </div>
                )
              })()}
            </Card>
          ) : (
            <Card className="p-12 text-center text-slate-400">Select an item from the queue to inspect.</Card>
          )}
        </div>
      </div>
    </div>
  )
}
