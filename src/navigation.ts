import { createSharedPathnamesNavigation } from 'next-intl/navigation'
import { locales } from './i18n/request'

export { locales }

export const { Link, redirect, usePathname, useRouter } = createSharedPathnamesNavigation({
  locales,
})
