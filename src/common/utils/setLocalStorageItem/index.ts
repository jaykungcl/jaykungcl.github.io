import type { StoredItem } from 'common/types'

import type { SetLocalStorageItemParams } from './types'

/**
 * Stores a value in localStorage with an expiry, for `getLocalStorageItem` to read back.
 *
 * @remarks
 * - Storage that throws (private mode, quota) is ignored: the value is a convenience,
 *   never something the page depends on.
 *
 * @typeParam Value - Shape of the value to store
 *
 * @example
 * ```ts
 * setLocalStorageItem({ key: 'app:demo.choice', value: 'dark', expireInMs: 60_000 })
 * ```
 */
export default function setLocalStorageItem<Value>({ key, value, expireInMs }: SetLocalStorageItemParams<Value>): void {
  const item: StoredItem<Value> = { value, expireAt: Date.now() + expireInMs }

  try {
    window.localStorage.setItem(key, JSON.stringify(item))
  } catch {
    return
  }
}
