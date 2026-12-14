import { Region } from './Region'
import type { SectionProps } from './Region.types'

/**
 * A section of a page, collapsible where asked.
 *
 * @param props - what the element is given.
 * @example
 * <Section />
 */
export const Section = ({ expandable = false, ...rest }: SectionProps) => (
    <Region variant="section" collapsible={expandable} {...rest} />
)
