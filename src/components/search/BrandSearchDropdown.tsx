'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { MOCK_BRANDS, MockBrand } from '@/lib/data/mockData'
import { Input } from '@/components/ui/input'
import { Search, Building2, CheckCircle2, ChevronRight } from 'lucide-react'

export function BrandSearchDropdown() {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const filteredBrands = query.trim() === ''
    ? MOCK_BRANDS.slice(0, 5) // Show top trending brands when empty
    : MOCK_BRANDS.filter(
        (b) =>
          b.name.toLowerCase().includes(query.toLowerCase()) ||
          b.category.toLowerCase().includes(query.toLowerCase()) ||
          b.industry.toLowerCase().includes(query.toLowerCase())
      )

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelectBrand = (slug: string) => {
    setIsOpen(false)
    router.push(`/brands/${slug}`)
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      setIsOpen(false)
      router.push(`/brands?query=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <div ref={dropdownRef} className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSearchSubmit} className="relative flex items-center">
        <Search className="absolute left-4 h-5 w-5 text-slate-400 z-10" />
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search any company, brand, product, or service..."
          className="h-14 pl-12 pr-32 text-base rounded-2xl border-slate-700 bg-slate-800/90 text-white placeholder:text-slate-400 focus-visible:ring-emerald-500 shadow-xl"
        />
        <button
          type="submit"
          className="absolute right-2 h-10 px-6 rounded-xl bg-emerald-600 font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm"
        >
          Search
        </button>
      </form>

      {/* Autocomplete Dropdown */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl z-50 text-left">
          <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <span>{query.trim() === '' ? 'Popular Brands' : 'Matching Companies & Brands'}</span>
            <span>{filteredBrands.length} found</span>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
            {filteredBrands.length === 0 ? (
              <div className="p-6 text-center text-sm text-slate-500">
                No matching brands or companies found. Try searching another name or suggest a new brand.
              </div>
            ) : (
              filteredBrands.map((brand) => (
                <div
                  key={brand.id}
                  onClick={() => handleSelectBrand(brand.slug)}
                  className="flex items-center justify-between p-4 hover:bg-slate-50 cursor-pointer transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 font-bold text-slate-700 text-base group-hover:bg-emerald-100 group-hover:text-emerald-800 transition-colors">
                      {brand.name[0]}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                          {brand.name}
                        </span>
                        {brand.isVerified && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        )}
                      </div>
                      <p className="text-xs text-slate-500">{brand.category} • ★ {brand.averageRating}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
