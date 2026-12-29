import { Pathname } from '@/shared/config'
import type { Option } from '@/shared/model'

/**
 * Breadcrumb trail for the timer page.
 */
export const uiTimerBreadcrumbs: Option[] = [
  { id: 'home', label: 'Home', value: Pathname.Home },
  { id: 'ui', label: 'UI', value: Pathname.UI },
  { id: 'timer', label: 'Timer', value: Pathname.UITimer }
]
