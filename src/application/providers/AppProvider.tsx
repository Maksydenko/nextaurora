import type { JSX, ReactNode } from 'react'

import { ThemeProvider } from 'next-themes'

import type { Locale } from '@/shared/config'

import { NextIntlProvider } from './NextIntlProvider'
import { QueryProvider } from './query/QueryProvider'

interface AppProviderProps {
  children: ReactNode
  locale: Locale
}

export const AppProvider = ({
  children,
  locale
}: AppProviderProps): JSX.Element => (
  <QueryProvider>
    <NextIntlProvider locale={locale}>
      <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
        {children}
      </ThemeProvider>
    </NextIntlProvider>
  </QueryProvider>
)
