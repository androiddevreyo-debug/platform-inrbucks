import Link from 'next/link'
import { ShieldCheck, Scale, FileText } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 font-extrabold text-slate-950">
                ₹
              </div>
              <span className="text-lg font-bold text-white">INRBucks</span>
            </div>
            <p className="text-xs text-slate-400">Real Experiences. Real Accountability.</p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Independent Editorial Moderation</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Navigation</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/brands" className="hover:text-emerald-400">
                  Explore Brands
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-emerald-400">
                  Consumer Reviews
                </Link>
              </li>
              <li>
                <Link href="/complaints" className="hover:text-emerald-400">
                  Public Complaints
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-emerald-400">
                  Sentiment Intelligence
                </Link>
              </li>
              <li>
                <Link href="/advertise" className="hover:text-emerald-400">
                  Advertise with Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Legal & Compliance</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy" className="hover:text-emerald-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-emerald-400">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/content-policy" className="hover:text-emerald-400">
                  Content Policy
                </Link>
              </li>
              <li>
                <Link href="/community-guidelines" className="hover:text-emerald-400">
                  Community Guidelines
                </Link>
              </li>
            </ul>
          </div>

          {/* Statutory Grievance Redressal (IT Act Compliance) */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-1.5">
              <Scale className="h-4 w-4 text-emerald-400" /> Statutory Compliance
            </h4>
            <p className="mt-4 text-xs text-slate-400">
              Pursuant to the Information Technology Intermediary Rules, 2021 and Digital Personal Data Protection Act, 2023.
            </p>
            <div className="mt-3">
              <Link
                href="/grievance-redressal"
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:underline"
              >
                <FileText className="h-3.5 w-3.5" />
                Grievance Redressal Portal &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          <p>© 2025 INRBucks. All rights reserved. Independent consumer review & reputation intelligence platform.</p>
        </div>
      </div>
    </footer>
  )
}
