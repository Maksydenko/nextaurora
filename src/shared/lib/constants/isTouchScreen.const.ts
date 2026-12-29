import { IS_BROWSER } from './isBrowser.const'

/**
 * `true` when the runtime reports touch capability (coarse pointer / maxTouchPoints).
 */
export const IS_TOUCH_SCREEN =
  IS_BROWSER && ('ontouchstart' in window || navigator.maxTouchPoints > 0)
