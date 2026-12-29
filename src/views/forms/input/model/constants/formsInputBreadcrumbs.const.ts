import { Pathname } from '@/shared/config'
import type { Option } from '@/shared/model'

/**
 * Breadcrumb trail for the input form page.
 */
export const formsInputBreadcrumbs: Option[] = [
  { id: 'home', label: 'Home', value: Pathname.Home },
  { id: 'forms', label: 'Forms', value: Pathname.Forms },
  { id: 'input', label: 'Input', value: Pathname.FormsInput }
]
