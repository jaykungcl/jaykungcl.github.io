import { FactLabel, FactRoot, FactValue } from './styled'
import type { FactItemProps } from './types'

/**
 * One short fact: a small label over its value. Renders a `dt` and `dd` pair, so it
 * belongs inside a `dl`. Props: {@link FactItemProps}.
 *
 * @example States
 * ```tsx
 * // default
 * <FactItem label="Based in">Somewhere</FactItem>
 *
 * // with a live value
 * <FactItem label="Local time">{clock}</FactItem>
 * ```
 */
const FactItem = ({ label, children, className }: FactItemProps) => (
  <FactRoot className={className}>
    <FactLabel>{label}</FactLabel>
    <FactValue>{children}</FactValue>
  </FactRoot>
)

export default FactItem
