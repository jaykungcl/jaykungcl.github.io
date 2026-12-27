import FactItem from 'modules/landing/components/FactItem'
import SectionShell from 'modules/landing/components/SectionShell'

import { AboutBody, FactList, Paragraph, Statement } from './styled'
import type { AboutSectionProps } from './types'

/**
 * The About section: one large statement, the paragraphs behind it, and a row of
 * short facts. Props: {@link AboutSectionProps}.
 *
 * @example States
 * ```tsx
 * // default — each block fades up as it scrolls in
 * <AboutSection link={link} about={about} />
 * ```
 */
const AboutSection = ({ link, about, className, discovery }: AboutSectionProps) => (
  <SectionShell className={className} link={link} discovery={discovery}>
    <AboutBody>
      <Statement>{about.statement}</Statement>
      {about.paragraphs.map((paragraph) => (
        <Paragraph key={paragraph}>{paragraph}</Paragraph>
      ))}
      <FactList>
        {about.facts.map((fact) => (
          <FactItem key={fact.label} label={fact.label}>
            {fact.value}
          </FactItem>
        ))}
      </FactList>
    </AboutBody>
  </SectionShell>
)

export default AboutSection
