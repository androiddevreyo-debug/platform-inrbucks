import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics'
import '../globals.css'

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

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const messages = await getMessages({ locale })

  return (
    <html lang={locale} className="h-full">
      <body className="flex min-h-full flex-col bg-slate-50 font-sans text-slate-900 antialiased">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <GoogleAnalytics />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
