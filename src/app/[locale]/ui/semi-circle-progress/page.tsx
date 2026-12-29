import type { JSX } from 'react'

import { setRequestLocale } from 'next-intl/server'

import { SemiCircleProgressView } from '@/views/ui/semiCircleProgress'

import { generateMetaTitle } from '@/shared/lib'
import type { PageProps } from '@/shared/model'

/**
 * Sets the document title of the semi-circle progress page.
 */
export const generateMetadata = async (): Promise<{ title: string }> => ({
  title: generateMetaTitle('Semi-circle progress')
})

const UiSemiCircleProgressPage = async (
  props: PageProps
): Promise<JSX.Element> => {
  const params = await props.params

  setRequestLocale(params.locale)

  return <SemiCircleProgressView />
}

export default UiSemiCircleProgressPage
