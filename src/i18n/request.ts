import { type AbstractIntlMessages, hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'

import { Translation } from '@/shared/config'

import { routing } from './routing'

const TRANSLATIONS = [Translation.Shared]

const importMessages = async (
  translations: Translation[],
  locale: string
): Promise<AbstractIntlMessages> => {
  const messages: AbstractIntlMessages = {}

  for (const translation of translations) {
    const file = (await import(
      `@/application/translations/${locale}/${translation}.json`
    )) as { default: AbstractIntlMessages }

    Object.assign(messages, file.default)
  }

  return messages
}

/**
 * Loads the messages for the requested locale, falling back to the default
 * locale when the requested one is not supported.
 */
const requestConfig = getRequestConfig(async ({ requestLocale }) => {
  const { defaultLocale, locales } = routing

  /**
   * Typically corresponds to the `[locale]` segment.
   */
  const requested = await requestLocale

  /**
   * Ensures that a valid `locale` is used.
   */
  const locale = hasLocale(locales, requested) ? requested : defaultLocale

  const messages = await importMessages(TRANSLATIONS, locale)

  return { locale, messages }
})

export default requestConfig
