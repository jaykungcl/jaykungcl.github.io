/**
 * Input of `setLocalStorageItem`.
 */
export interface SetLocalStorageItemParams<Value> {
  /** The localStorage key, from a `<Module>LocalStorageKey` enum. */
  key: string
  /** Any JSON-serialisable value. */
  value: Value
  /** How long the value stays readable, in milliseconds from now. */
  expireInMs: number
}
