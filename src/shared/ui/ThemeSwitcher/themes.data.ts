import { HiComputerDesktop, HiMoon, HiSun } from 'react-icons/hi2'

import type { OptionWithIcon } from '@/shared/model'

import { Theme } from './theme.enum'

/**
 * Theme switcher entries (system / light / dark) with icons.
 */
export const themes: OptionWithIcon<Theme>[] = [
  { icon: HiComputerDesktop, id: 1, label: 'System', value: Theme.System },
  { icon: HiSun, id: 2, label: 'Light', value: Theme.Light },
  { icon: HiMoon, id: 3, label: 'Dark', value: Theme.Dark }
]
