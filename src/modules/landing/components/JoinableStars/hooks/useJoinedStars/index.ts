import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

import getLocalStorageItem from 'common/utils/getLocalStorageItem'
import removeLocalStorageItem from 'common/utils/removeLocalStorageItem'
import setLocalStorageItem from 'common/utils/setLocalStorageItem'
import {
  CONSTELLATION_EXPIRE_IN_MS,
  CONSTELLATION_NAME_MAX_LENGTH,
  EMPTY_CONSTELLATION,
  MAX_JOIN_COUNT,
} from 'modules/landing/components/JoinableStars/constants'
import type { Constellation } from 'modules/landing/components/JoinableStars/types'
import { LandingLocalStorageKey } from 'modules/landing/keys'

import type { UseJoinedStarsReturn } from './types'
import sanitizeConstellation from './utils/sanitizeConstellation'
import scatterStars from './utils/scatterStars'

/**
 * Owns a visitor's sky: the stars scattered for them, which ones they joined, the
 * shape's name, and keeping a drawing in localStorage so it is still there next visit.
 *
 * @remarks
 * - Starts with no stars and fills the sky after mount, so the first client render
 *   matches the server's and hydration never mismatches.
 * - With a kept drawing, the stars it was drawn on come back with it. Otherwise the
 *   stars are scattered afresh, as many as the box has room for. The box is measured
 *   once, the first time it has a size: where a layout hides it, the stars wait until
 *   it is shown.
 * - Joining the star that was joined last, or joining past the cap, does nothing.
 * - The returned functions are re-created each render; do not rely on their identity.
 *
 * @param boxRef - The box the stars are placed in; measured once, when it first has a size
 * @returns The sky, and `joinStar`, `renameConstellation` and `clearConstellation`
 *
 * @example
 * ```tsx
 * const boxRef = useRef<HTMLDivElement>(null)
 * const { constellation, joinStar } = useJoinedStars(boxRef)
 * ```
 */
export default function useJoinedStars(boxRef: RefObject<HTMLElement | null>): UseJoinedStarsReturn {
  const [constellation, setConstellation] = useState<Constellation>(EMPTY_CONSTELLATION)

  useEffect(() => {
    const kept = sanitizeConstellation(getLocalStorageItem<unknown>(LandingLocalStorageKey.Constellation))
    const box = boxRef.current

    if (kept.joined.length > 0 || !box) {
      setConstellation(kept)

      return
    }

    const handleBoxResize = (): void => {
      if (box.clientWidth === 0 || box.clientHeight === 0) {
        return
      }

      setConstellation({
        ...EMPTY_CONSTELLATION,
        stars: scatterStars({ width: box.clientWidth, height: box.clientHeight }),
      })
      observer.disconnect()
    }
    const observer = new ResizeObserver(handleBoxResize)

    observer.observe(box)

    return (): void => {
      observer.disconnect()
    }
  }, [boxRef])

  const saveConstellation = (next: Constellation): void => {
    setConstellation(next)
    setLocalStorageItem({
      key: LandingLocalStorageKey.Constellation,
      value: next,
      expireInMs: CONSTELLATION_EXPIRE_IN_MS,
    })
  }

  const joinStar = (starIndex: number): void => {
    const { joined } = constellation

    if (joined.at(-1) === starIndex || joined.length >= MAX_JOIN_COUNT) {
      return
    }

    saveConstellation({ ...constellation, joined: [...joined, starIndex] })
  }

  const renameConstellation = (name: string): void => {
    saveConstellation({ ...constellation, name: name.slice(0, CONSTELLATION_NAME_MAX_LENGTH) })
  }

  const clearConstellation = (): void => {
    setConstellation({ ...EMPTY_CONSTELLATION, stars: constellation.stars })
    removeLocalStorageItem(LandingLocalStorageKey.Constellation)
  }

  return { constellation, joinStar, renameConstellation, clearConstellation }
}
