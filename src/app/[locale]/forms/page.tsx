import type { JSX } from 'react'

import { setRequestLocale } from 'next-intl/server'

import { FormsOverview } from '@/views/forms/overview'

import { generateMetaTitle } from '@/shared/lib'
import type { PageProps } from '@/shared/model'

/**
 * Sets the document title of the forms overview page.
 */
export const generateMetadata = async (): Promise<{ title: string }> => ({
  title: generateMetaTitle('Forms')
})

const FormsIndexPage = async (props: PageProps): Promise<JSX.Element> => {
  const params = await props.params

  setRequestLocale(params.locale)

  return <FormsOverview />
}

export default FormsIndexPage
