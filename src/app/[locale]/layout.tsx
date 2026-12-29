import type { JSX, ReactNode } from 'react'

import { RootDocument } from '@/application/documents'

import type { Locale } from '@/shared/config'
import type { PageProps } from '@/shared/model'

import { routing } from '@/i18n/routing'

/**
 * Returns 404 for locales not listed in `generateStaticParams`.
 */
export const dynamicParams = false

interface GenerateStaticParamsReturn {
  locale: Locale
}

/**
 * Prerenders every locale supported by the routing config.
 */
export const generateStaticParams = (): GenerateStaticParamsReturn[] =>
  routing.locales.map(locale => ({ locale }))

interface LocaleLayoutProps extends PageProps {
  children: ReactNode
}

const LocaleLayout = async ({
  children,
  ...rest
}: LocaleLayoutProps): Promise<JSX.Element> => {
  const { locale } = await rest.params

  return <RootDocument locale={locale}>{children}</RootDocument>
}

export default LocaleLayout
