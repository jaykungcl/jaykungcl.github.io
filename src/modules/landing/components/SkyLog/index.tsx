import { SKY_OBJECT_KINDS } from 'modules/landing/constants'
import useSkyLog from 'modules/landing/hooks/useSkyLog'

import { SKY_LOG_COMPLETE, SKY_LOG_FOUND, SKY_LOG_LABEL } from './locales'
import type { SkyLogProps } from './types'

/**
 * The tally of hidden objects found, such as "Sky log · 2 / 5 found".
 * Props: {@link SkyLogProps}.
 *
 * @remarks
 * - Renders nothing until the first object is found, so the hunt stays a secret.
 * - A live region: each find is announced.
 *
 * @example States
 * ```tsx
 * // nothing found — renders nothing
 * // some found — "Sky log · 2 / 5 found"
 * // all found — "Sky log · 5 / 5 · clear skies"
 * <SkyLog client:idle />
 * ```
 */
// NOTE: a self-contained widget: the sky log is the visitor's own, the same wherever it is placed
const SkyLog = ({ className }: SkyLogProps) => {
  const { found } = useSkyLog()
  const total = SKY_OBJECT_KINDS.length
  const ending = found.length === total ? `· ${SKY_LOG_COMPLETE}` : SKY_LOG_FOUND

  if (found.length === 0) {
    return null
  }

  return <span className={className} role="status">{`${SKY_LOG_LABEL} · ${found.length} / ${total} ${ending}`}</span>
}

export default SkyLog
