import { Pathname } from '@/shared/config'
import type { Option } from '@/shared/model'

/**
 * Breadcrumb trail for the table page.
 */
export const uiTableBreadcrumbs: Option[] = [
  { id: 'home', label: 'Home', value: Pathname.Home },
  { id: 'ui', label: 'UI', value: Pathname.UI },
  { id: 'table', label: 'Table', value: Pathname.UITable }
]
