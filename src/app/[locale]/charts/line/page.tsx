import type { JSX } from 'react'

import { setRequestLocale } from 'next-intl/server'

import { LineView } from '@/views/charts/line'

import { generateMetaTitle } from '@/shared/lib'
import type { PageProps } from '@/shared/model'

/**
 * Sets the document title of the line chart page.
 */
export const generateMetadata = async (): Promise<{ title: string }> => ({
  title: generateMetaTitle('Line chart')
})

const ChartsLinePage = async (props: PageProps): Promise<JSX.Element> => {
  const params = await props.params

  setRequestLocale(params.locale)

  return <LineView />
}

export default ChartsLinePage
