import { atom } from 'jotai'

import type { Option } from '../types/option.type'

/**
 * Client-side breadcrumb trail for the shell header; cleared when nothing sets it.
 */
export const breadcrumbsAtom = atom<null | Option[]>(null)
