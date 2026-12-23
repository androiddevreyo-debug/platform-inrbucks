import { getRequestConfig } from 'next-intl/server'
import { locales, defaultLocale } from './src/i18n/request'

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale
  if (!locale || !locales.includes(locale as any)) {
    locale = defaultLocale
  }

  return {
    locale,
    messages: (await import(`./src/messages/${locale}.json`)).default,
  }
})
