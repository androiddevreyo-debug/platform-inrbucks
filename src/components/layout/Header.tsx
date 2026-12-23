'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ShieldCheck, Menu, X, PlusCircle, AlertCircle } from 'lucide-react'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 font-black text-white shadow-md">
            ₹
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              INR<span className="text-emerald-600">Bucks</span>
            </span>
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
              Real Experiences
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/brands" className="text-sm font-medium text-slate-700 hover:text-emerald-600">
            Explore Brands
          </Link>
          <Link href="/reviews" className="text-sm font-medium text-slate-700 hover:text-emerald-600">
            Reviews
          </Link>
          <Link href="/complaints" className="text-sm font-medium text-slate-700 hover:text-emerald-600">
            Complaints
          </Link>
          <Link href="/insights" className="text-sm font-medium text-slate-700 hover:text-emerald-600">
            Insights
          </Link>
          <Link href="/advertise" className="text-sm font-medium text-slate-700 hover:text-emerald-600">
            Advertise
          </Link>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/submit/review">
            <Button variant="outline" size="sm" className="gap-1.5">
              <PlusCircle className="h-4 w-4 text-emerald-600" />
              Write a Review
            </Button>
          </Link>
          <Link href="/submit/complaint">
            <Button variant="danger" size="sm" className="gap-1.5">
              <AlertCircle className="h-4 w-4" />
              Raise a Complaint
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            <Link
              href="/brands"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-800"
            >
              Explore Brands
            </Link>
            <Link
              href="/reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-800"
            >
              Reviews
            </Link>
            <Link
              href="/complaints"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-800"
            >
              Complaints
            </Link>
            <Link
              href="/insights"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-800"
            >
              Insights
            </Link>
            <Link
              href="/advertise"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-800"
            >
              Advertise
            </Link>
            <hr className="my-2 border-slate-200" />
            <Link href="/submit/review" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full justify-center gap-2">
                <PlusCircle className="h-4 w-4 text-emerald-600" />
                Write a Review
              </Button>
            </Link>
            <Link href="/submit/complaint" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="danger" className="w-full justify-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Raise a Complaint
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
