'use client'

import { useLocale } from 'next-intl'
import { useRouter, usePathname } from '@/navigation'

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const toggleLanguage = (newLocale: 'en' | 'hi') => {
    router.replace(pathname, { locale: newLocale })
  }

  return (
    <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 text-xs font-medium">
      <button
        onClick={() => toggleLanguage('en')}
        className={`rounded px-2 py-1 transition-colors ${
          locale === 'en' ? 'bg-white font-bold text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        EN
      </button>
      <span className="text-slate-300">|</span>
      <button
        onClick={() => toggleLanguage('hi')}
        className={`rounded px-2 py-1 transition-colors ${
          locale === 'hi' ? 'bg-white font-bold text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        हिंदी
      </button>
    </div>
  )
}
