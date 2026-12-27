/**
 * Removes one localStorage entry, ignoring storage that throws.
 *
 * @param key - The localStorage key, from a `<Module>LocalStorageKey` enum
 *
 * @example
 * ```ts
 * removeLocalStorageItem('app:demo.choice')
 * ```
 */
export default function removeLocalStorageItem(key: string): void {
  try {
    window.localStorage.removeItem(key)
  } catch {
    return
  }
}
