import { MAIL_SCHEME } from './constants'

/**
 * Builds a link that opens the visitor's mail app on a new message.
 *
 * @param email - The address the message goes to
 * @returns The `mailto:` address
 *
 * @example
 * ```ts
 * getMailHref('name@example.com') // 'mailto:name@example.com'
 * ```
 */
export default function getMailHref(email: string): string {
  return `${MAIL_SCHEME}${email}`
}
