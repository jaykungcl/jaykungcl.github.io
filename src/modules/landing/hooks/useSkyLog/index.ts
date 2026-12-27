import { useSyncExternalStore } from 'react'

import setLocalStorageItem from 'common/utils/setLocalStorageItem'
import { SKY_LOG_EXPIRE_IN_MS, SKY_OBJECT_KINDS } from 'modules/landing/constants'
import type { SkyObjectKind } from 'modules/landing/constants'
import { LandingLocalStorageKey, LandingWindowEventKey } from 'modules/landing/keys'
import startMeteorShower from 'modules/landing/utils/startMeteorShower'

import { EMPTY_SNAPSHOT, SNAPSHOT_SEPARATOR } from './constants'
import type { UseSkyLogReturn } from './types'
import readSkyLog from './utils/readSkyLog'
import subscribeSkyLog from './utils/subscribeSkyLog'

/**
 * Before hydration there is no storage to read, so the log starts empty.
 */
function readEmptySkyLog(): string {
  return EMPTY_SNAPSHOT
}

/**
 * The visitor's sky log: which hidden objects they have found. Every component that
 * calls it sees the same log, wherever it sits on the page, and it is still there on
 * the next visit.
 *
 * @remarks
 * - The log lives in localStorage, not in React state, so separately hydrated parts
 *   of the page share it; each re-renders when any of them adds to it.
 * - Starts empty on the server and during hydration, then picks up the saved log.
 * - Finding the last object sets off a meteor shower, once.
 * - `logObject` is re-created each render; do not rely on its identity.
 *
 * @returns The found objects and `logObject`
 *
 * @example
 * ```tsx
 * const { found, logObject } = useSkyLog()
 * ```
 */
export default function useSkyLog(): UseSkyLogReturn {
  const snapshot = useSyncExternalStore(subscribeSkyLog, readSkyLog, readEmptySkyLog)
  const found = snapshot === EMPTY_SNAPSHOT ? [] : (snapshot.split(SNAPSHOT_SEPARATOR) as SkyObjectKind[])

  const logObject = (kind: SkyObjectKind): void => {
    if (found.includes(kind)) {
      return
    }

    const nextFound = [...found, kind]

    setLocalStorageItem({ key: LandingLocalStorageKey.SkyLog, value: nextFound, expireInMs: SKY_LOG_EXPIRE_IN_MS })
    window.dispatchEvent(new Event(LandingWindowEventKey.SkyLogChange))

    if (nextFound.length === SKY_OBJECT_KINDS.length) {
      startMeteorShower()
    }
  }

  return { found, logObject }
}
