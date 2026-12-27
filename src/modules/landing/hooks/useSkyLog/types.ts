import type { SkyObjectKind } from 'modules/landing/constants'

/**
 * What `useSkyLog` gives a component.
 */
export interface UseSkyLogReturn {
  /** The hidden objects the visitor has found so far, in page order. */
  found: SkyObjectKind[]
  /** Records an object as found; a second call for the same object does nothing. */
  logObject: (kind: SkyObjectKind) => void
}
