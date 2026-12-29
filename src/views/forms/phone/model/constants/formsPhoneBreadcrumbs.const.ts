import { Pathname } from '@/shared/config'
import type { Option } from '@/shared/model'

/**
 * Breadcrumb trail for the phone form page.
 */
export const formsPhoneBreadcrumbs: Option[] = [
  { id: 'home', label: 'Home', value: Pathname.Home },
  { id: 'forms', label: 'Forms', value: Pathname.Forms },
  { id: 'phone', label: 'Phone', value: Pathname.FormsPhone }
]
