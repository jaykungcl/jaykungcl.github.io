import ExternalLink from 'modules/landing/components/ExternalLink'
import FactItem from 'modules/landing/components/FactItem'
import SectionShell from 'modules/landing/components/SectionShell'

import CopyButton from './components/CopyButton'
import { ContactBody, EmailLink, EmailRow, FactList, Invitation, ProfileRow } from './styled'
import type { ContactSectionProps } from './types'
import getMailHref from './utils/getMailHref'

/**
 * The Contact section: a short greeting, the email address as its leading link, links
 * out to other profiles, then the owner's local time. Props: {@link ContactSectionProps}.
 *
 * @remarks
 * - The address is a `mailto:` link, so a press opens the visitor's mail app with a
 *   new message already addressed. A small icon beside it copies the address instead,
 *   for a visitor with no mail app set up, and the spectrum washes across the
 *   address as it does.
 * - The clock is passed in because it is live; without it the section ends at the
 *   profile links.
 *
 * @example States
 * ```tsx
 * // default — a long address wraps instead of overflowing on a phone
 * <ContactSection link={link} contact={contact} />
 *
 * // with the owner's local time below the links
 * <ContactSection link={link} contact={contact}>
 *   <LocalTime slot="clock" client:visible place="Bangkok" timeZone="Asia/Bangkok" zoneLabel="UTC+7" />
 * </ContactSection>
 * ```
 */
const ContactSection = ({ link, contact, className, clock, discovery }: ContactSectionProps) => (
  <SectionShell className={className} link={link} discovery={discovery}>
    <ContactBody>
      <Invitation>{contact.invitation}</Invitation>
      <EmailRow>
        <EmailLink href={getMailHref(contact.email)}>{contact.email}</EmailLink>
        <CopyButton value={contact.email} label={contact.copyLabel} copiedLabel={contact.copiedLabel} />
      </EmailRow>
      <ProfileRow>
        {contact.links.map((profile) => (
          <ExternalLink key={profile.href} link={profile} />
        ))}
      </ProfileRow>
      {clock ? (
        <FactList>
          <FactItem label={contact.clock.label}>{clock}</FactItem>
        </FactList>
      ) : undefined}
    </ContactBody>
  </SectionShell>
)

export default ContactSection
