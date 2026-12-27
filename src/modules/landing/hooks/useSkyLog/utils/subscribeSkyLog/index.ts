import { LandingWindowEventKey } from 'modules/landing/keys'

import { STORAGE_EVENT } from './constants'
import type { SubscribeSkyLogReturn } from './types'

/**
 * Calls back whenever the sky log may have changed: in this tab, when a component
 * adds to it, and in another tab, when storage changes.
 *
 * @param onChange - Called with no arguments on every possible change
 * @returns A function that stops the calls
 *
 * @example
 * ```ts
 * const unsubscribe = subscribeSkyLog(handleChange)
 * ```
 */
export default function subscribeSkyLog(onChange: () => void): SubscribeSkyLogReturn {
  window.addEventListener(LandingWindowEventKey.SkyLogChange, onChange)
  window.addEventListener(STORAGE_EVENT, onChange)

  return (): void => {
    window.removeEventListener(LandingWindowEventKey.SkyLogChange, onChange)
    window.removeEventListener(STORAGE_EVENT, onChange)
  }
}
