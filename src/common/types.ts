/**
 * The envelope every localStorage write is wrapped in, so a value can expire.
 */
export interface StoredItem<Value> {
  /** The value the caller stored. */
  value: Value
  /** Epoch milliseconds after which the value is treated as absent. */
  expireAt: number
}
