import type { JSX, ReactNode } from 'react'

import { notFound } from 'next/navigation'

import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'

import { routing } from '@/i18n/routing'

interface NextIntlProviderProps {
  children: ReactNode
  locale: string
}

export const NextIntlProvider = async ({
  children,
  locale
}: NextIntlProviderProps): Promise<JSX.Element> => {
  /**
   * Ensures that the incoming `locale` is valid.
   */
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  /**
   * Enables static rendering.
   */
  setRequestLocale(locale)

  /**
   * Providing all messages to the client side is the easiest way to get
   * started.
   */
  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      {children}
    </NextIntlClientProvider>
  )
}
