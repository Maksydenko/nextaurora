import { Pathname } from '@/shared/config'
import type { Option } from '@/shared/model'

/**
 * Breadcrumb trail for the semi-circle progress page.
 */
export const uiSemiCircleProgressBreadcrumbs: Option[] = [
  { id: 'home', label: 'Home', value: Pathname.Home },
  { id: 'ui', label: 'UI', value: Pathname.UI },
  {
    id: 'semiCircleProgress',
    label: 'Semi-circle progress',
    value: Pathname.UISemiCircleProgress
  }
]
