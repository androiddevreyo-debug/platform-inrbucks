import { MetadataRoute } from 'next'
import { MOCK_BRANDS } from '@/lib/data/mockData'
import { APP_CONFIG } from '@/config/appConfig'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.inrbucks.in'

  const routes = [
    '',
    '/brands',
    '/reviews',
    '/complaints',
    '/insights',
    '/advertise',
    '/grievance-redressal',
    '/privacy-policy',
    '/terms',
    '/content-policy',
    '/community-guidelines',
  ]

  const sitemapEntries: MetadataRoute.Sitemap = []

  if (APP_CONFIG.i18nEnabled) {
    APP_CONFIG.supportedLocales.forEach((locale) => {
      routes.forEach((route) => {
        sitemapEntries.push({
          url: `${baseUrl}/${locale}${route}`,
          lastModified: new Date(),
          changeFrequency: route === '' ? 'daily' : 'weekly',
          priority: route === '' ? 1.0 : 0.8,
        })
      })

      MOCK_BRANDS.forEach((brand) => {
        sitemapEntries.push({
          url: `${baseUrl}/${locale}/brands/${brand.slug}`,
          lastModified: new Date(),
          changeFrequency: 'daily',
          priority: 0.9,
        })
      })
    })
  } else {
    routes.forEach((route) => {
      sitemapEntries.push({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'daily' : 'weekly',
        priority: route === '' ? 1.0 : 0.8,
      })
    })

    MOCK_BRANDS.forEach((brand) => {
      sitemapEntries.push({
        url: `${baseUrl}/brands/${brand.slug}`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      })
    })
  }

  return sitemapEntries
}
