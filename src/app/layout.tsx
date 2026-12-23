import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics'
import './globals.css'

export const metadata: Metadata = {
  title: 'INRBucks — Real Experiences. Real Accountability.',
  description: 'Independent consumer experience, review, complaint, feedback and brand reputation intelligence platform in India.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.inrbucks.in'),
  openGraph: {
    title: 'INRBucks — Real Experiences. Real Accountability.',
    description: 'Discover genuine consumer reviews, complaints and brand sentiment across India.',
    siteName: 'INRBucks',
    locale: 'en_IN',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col bg-slate-50 font-sans text-slate-900 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  )
}
