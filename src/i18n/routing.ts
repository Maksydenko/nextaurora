import { defineRouting } from 'next-intl/routing'

import { Locale } from '@/shared/config'

/**
 * Locale routing shared by the proxy, navigation wrappers and request config.
 * The default locale has no URL prefix.
 */
export const routing = defineRouting({
  /**
   * Used when no locale matches.
   */
  defaultLocale: Locale.Default,
  localePrefix: 'as-needed',

  /**
   * A list of all supported locales.
   */
  locales: [Locale.EN, Locale.UK]
})
