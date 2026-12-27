import getLocalStorageItem from 'common/utils/getLocalStorageItem'
import { SKY_OBJECT_KINDS } from 'modules/landing/constants'
import { EMPTY_SNAPSHOT, SNAPSHOT_SEPARATOR } from 'modules/landing/hooks/useSkyLog/constants'
import { LandingLocalStorageKey } from 'modules/landing/keys'

/**
 * Reads the saved sky log as one string, the form `useSyncExternalStore` needs:
 * equal logs give equal strings, so an unchanged log never causes a render.
 *
 * @remarks
 * - Kinds that no longer exist are dropped and the rest are put in page order, so a
 *   hand-edited or outdated entry still reads as a valid log.
 *
 * @returns The found kinds joined by commas; an empty string when nothing is saved
 *
 * @example
 * ```ts
 * readSkyLog() // 'pulsar,comet'
 * ```
 */
export default function readSkyLog(): string {
  const stored = getLocalStorageItem<unknown>(LandingLocalStorageKey.SkyLog)

  if (!Array.isArray(stored)) {
    return EMPTY_SNAPSHOT
  }

  return SKY_OBJECT_KINDS.filter((kind): boolean => stored.includes(kind)).join(SNAPSHOT_SEPARATOR)
}
