import type { ReactNode } from 'react'

import type { Metadata } from 'next'

/**
 * Links the web app manifest on every page.
 */
export const metadata: Metadata = { manifest: '/manifest.webmanifest' }

interface RootLayoutProps {
  children: ReactNode
}

/**
 * Since there is a `not-found.tsx` page at the root, a layout file is required,
 * even if it just passes children through.
 */
const RootLayout = ({ children }: RootLayoutProps): ReactNode => children

export default RootLayout
