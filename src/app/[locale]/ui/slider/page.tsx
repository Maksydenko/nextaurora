import type { JSX } from 'react'

import { setRequestLocale } from 'next-intl/server'

import { SliderView } from '@/views/ui/slider'

import { generateMetaTitle } from '@/shared/lib'
import type { PageProps } from '@/shared/model'

/**
 * Sets the document title of the slider page.
 */
export const generateMetadata = async (): Promise<{ title: string }> => ({
  title: generateMetaTitle('Slider')
})

const UiSliderPage = async (props: PageProps): Promise<JSX.Element> => {
  const params = await props.params

  setRequestLocale(params.locale)

  return <SliderView />
}

export default UiSliderPage
