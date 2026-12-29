'use client'

import { useSyncExternalStore } from 'react'

const subscribe = (): (() => void) => () => {}

const getClientSnapshot = (): boolean => true

const getServerSnapshot = (): boolean => false

/**
 * Reports whether the component renders on the client after hydration.
 *
 * @returns `false` during SSR and hydration, `true` in every other client render.
 *
 * @remarks
 * Common pattern to gate client-only UI or measurements that depend on `window`.
 * A component mounted by client-side navigation gets `true` on its first render, without an extra render.
 */
export const useMounted = (): boolean =>
  useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)
