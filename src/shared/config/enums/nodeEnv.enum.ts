import type { ValueOf } from '@/shared/model/types/valueOf.type'

/**
 * Built-in `NODE_ENV` values that Next.js sets. Do not assign `NODE_ENV` in env files.
 *
 * @remarks
 * `next dev` sets `development`. `next build` and `next start` set `production`.
 */
export const NodeEnv = {
  Development: 'development',
  Production: 'production'
} as const
export type NodeEnv = ValueOf<typeof NodeEnv>
