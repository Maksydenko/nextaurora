import createMiddleware from 'next-intl/middleware'

import { routing } from './i18n/routing'

/**
 * Detects the locale and redirects or rewrites requests to the matching
 * localized route.
 */
export default createMiddleware(routing)

/**
 * Limits the proxy to page requests, skipping API routes, Next.js and Vercel
 * internals, and files with an extension.
 */
export const config = {
  /**
   * Matcher entries are linked with a logical "or", so the proxy is invoked if
   * any one of them matches.
   */
  matcher: [
    /**
     * Matches all pathnames except:
     * - those starting with `/api`, `/trpc`, `/_next` or `/_vercel`;
     * - those containing a dot (e.g. `favicon.ico`).
     */
    '/((?!api|_next|_vercel|.*\\..*).*)'
  ]
}
