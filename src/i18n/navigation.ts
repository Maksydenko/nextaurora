import { createNavigation } from 'next-intl/navigation'

import { routing } from './routing'

/**
 * Locale-aware wrappers around the Next.js navigation APIs. Use them instead of
 * `next/link` and `next/navigation` for internal links.
 */
export const { getPathname, Link, redirect, usePathname, useRouter } =
  createNavigation(routing)
