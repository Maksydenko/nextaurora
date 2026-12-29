import {
  defaultShouldDehydrateQuery,
  isServer,
  QueryClient
} from '@tanstack/react-query'

import { QueryStatus } from '@/shared/lib'
import { Time } from '@/shared/model'

const STALE_TIME_IN_SECONDS = 60

/**
 * Returns a TanStack `QueryClient` with shared defaults (stale time, retry, dehydration rules).
 */
const makeQueryClient = (): QueryClient =>
  new QueryClient({
    defaultOptions: {
      dehydrate: {
        /**
         * Includes pending queries in dehydration.
         */
        shouldDehydrateQuery: query =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === QueryStatus.Pending
      },
      queries: {
        refetchOnWindowFocus: false,
        retry: 1,
        staleTime: STALE_TIME_IN_SECONDS * Time.MillisecondsInSecond
      }
    }
  })

/**
 * Browser singleton vs fresh server instance for React Query.
 *
 * @returns A `QueryClient` — new on the server each call, reused in the browser across suspends.
 *
 * @remarks Browser reuse avoids losing in-flight queries when React suspends before a boundary below the provider.
 */
export const getQueryClient = (): QueryClient => {
  let browserQueryClient: null | QueryClient = null

  if (isServer) {
    /**
     * On the server, always creates a new query client.
     */
    return makeQueryClient()
  } else {
    /**
     * In the browser, creates a new query client only if one does not exist
     * yet. This is very important because it avoids recreating the client if
     * React suspends during the initial render. It may not be needed if there
     * is a Suspense boundary below the creation of the query client.
     */
    if (!browserQueryClient) {
      browserQueryClient = makeQueryClient()
    }

    return browserQueryClient
  }
}
