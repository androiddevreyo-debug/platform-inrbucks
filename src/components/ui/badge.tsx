import * as React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'positive' | 'neutral' | 'negative' | 'info' | 'outline'
}

export function Badge({ className, variant = 'info', ...props }: BadgeProps) {
  const base = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors'

  const variants = {
    positive: 'bg-emerald-100 text-emerald-800 border border-emerald-200',
    neutral: 'bg-amber-100 text-amber-800 border border-amber-200',
    negative: 'bg-rose-100 text-rose-800 border border-rose-200',
    info: 'bg-sky-100 text-sky-800 border border-sky-200',
    outline: 'border border-slate-300 text-slate-700 bg-white',
  }

  return <div className={cn(base, variants[variant], className)} {...props} />
}
