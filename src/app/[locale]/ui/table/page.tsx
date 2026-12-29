import type { JSX } from 'react'

import { setRequestLocale } from 'next-intl/server'

import { TableView } from '@/views/ui/table'

import { generateMetaTitle } from '@/shared/lib'
import type { PageProps } from '@/shared/model'

/**
 * Sets the document title of the table page.
 */
export const generateMetadata = async (): Promise<{ title: string }> => ({
  title: generateMetaTitle('Table')
})

const UiTablePage = async (props: PageProps): Promise<JSX.Element> => {
  const params = await props.params

  setRequestLocale(params.locale)

  return <TableView />
}

export default UiTablePage
