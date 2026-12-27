import { useEffect, useState } from 'react'

import type { MeteorShower } from 'modules/landing/components/ShowerCall/types'

import getNextMeteorShower from './utils/getNextMeteorShower'

/**
 * The next of the year's meteor showers, counting from today.
 *
 * @remarks
 * - Worked out after mount from the visitor's clock, so the server-rendered page and
 *   the first client render agree and hydration never mismatches.
 *
 * @returns The shower, or `undefined` before mount
 *
 * @example
 * ```tsx
 * const nextShower = useNextShower()
 * ```
 */
export default function useNextShower(): MeteorShower | undefined {
  const [nextShower, setNextShower] = useState<MeteorShower>()

  useEffect(() => {
    setNextShower(getNextMeteorShower(new Date()))
  }, [])

  return nextShower
}
