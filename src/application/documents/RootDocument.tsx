import type { JSX, ReactNode } from 'react'

import { clsx } from 'clsx'

import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

import { inter, jetbrainsMono, type Locale, NodeEnv } from '@/shared/config'

import { AppProvider } from '../providers/AppProvider'
import { AppShell } from '../shells/AppShell/AppShell'

import '@/application/styles/globals.scss'

interface RootDocumentProps {
  children: ReactNode
  locale: Locale
}

export const RootDocument = async ({
  children,
  locale
}: RootDocumentProps): Promise<JSX.Element> => (
  <html
    className={clsx(inter.variable, jetbrainsMono.variable)}
    id="html"
    lang={locale}
    suppressHydrationWarning
  >
    <body>
      <AppProvider locale={locale}>
        <AppShell>{children}</AppShell>

        {process.env.NODE_ENV !== NodeEnv.Development && (
          <>
            <Analytics />

            <SpeedInsights />
          </>
        )}
      </AppProvider>
    </body>
  </html>
)
