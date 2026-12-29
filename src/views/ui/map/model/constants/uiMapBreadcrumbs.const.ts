import { Pathname } from '@/shared/config'
import type { Option } from '@/shared/model'

/**
 * Breadcrumb trail for the map page.
 */
export const uiMapBreadcrumbs: Option[] = [
  { id: 'home', label: 'Home', value: Pathname.Home },
  { id: 'ui', label: 'UI', value: Pathname.UI },
  { id: 'map', label: 'Map', value: Pathname.UIMap }
]
