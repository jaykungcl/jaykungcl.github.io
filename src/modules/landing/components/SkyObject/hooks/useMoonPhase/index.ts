import { useEffect, useState } from 'react'

import type { MoonPhase } from 'modules/landing/components/SkyObject/types'
import { SkyObjectKind } from 'modules/landing/constants'

import getMoonPhase from './utils/getMoonPhase'

/**
 * Tonight's phase of the Moon, for the object that is the Moon; nothing for any
 * other object.
 *
 * @remarks
 * - Worked out after mount from the visitor's clock, so the server-rendered page and
 *   the first client render agree and hydration never mismatches.
 * - Read once; it does not tick while the page stays open.
 *
 * @param kind - The object asking
 * @returns The phase, or `undefined` before mount and for every object but the Moon
 *
 * @example
 * ```tsx
 * const moonPhase = useMoonPhase(SkyObjectKind.Moon)
 * ```
 */
export default function useMoonPhase(kind: SkyObjectKind): MoonPhase | undefined {
  const [moonPhase, setMoonPhase] = useState<MoonPhase>()

  useEffect(() => {
    if (kind === SkyObjectKind.Moon) {
      setMoonPhase(getMoonPhase(new Date()))
    }
  }, [kind])

  return moonPhase
}
