import type { StoredItem } from 'common/types'

/**
 * Reads a value written by `setLocalStorageItem`, treating an expired, malformed
 * or unreadable entry as absent.
 *
 * @remarks
 * - An expired entry is removed on read, so storage does not keep dead keys.
 * - Storage that throws (private mode, blocked cookies) reads as absent.
 *
 * @typeParam Value - Shape of the stored value
 * @param key - The localStorage key, from a `<Module>LocalStorageKey` enum
 * @returns The stored value, or `undefined` when there is none to use
 *
 * @example A live entry
 * ```ts
 * getLocalStorageItem<string>('app:demo.choice') // 'dark'
 * ```
 *
 * @example Missing or expired
 * ```ts
 * getLocalStorageItem<string>('app:demo.unknown') // undefined
 * ```
 */
export default function getLocalStorageItem<Value>(key: string): Value | undefined {
  try {
    const raw = window.localStorage.getItem(key)

    if (!raw) {
      return undefined
    }

    const item = JSON.parse(raw) as StoredItem<Value>

    if (item.expireAt <= Date.now()) {
      window.localStorage.removeItem(key)

      return undefined
    }

    return item.value
  } catch {
    return undefined
  }
}
