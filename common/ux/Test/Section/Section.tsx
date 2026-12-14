import { SectionAccessor } from './Section.accessor'
import { Accessor } from '../Accessor'

/**
 * The accessor for a `Section`: the header it toggles by, and what it holds open.
 *
 * @param label - the section's accessible name.
 */
export const Section = Object.assign(
    (label: string): SectionAccessor => {
        const element = Accessor.screen.getByRole('region', { name: label })

        return new SectionAccessor(element, `Section('${label}')`)
    },
    {
        byTitle: (title: string | RegExp): SectionAccessor => {
            const element = Accessor.screen.getByText(title).closest('section')

            return new SectionAccessor(element, `Section.byTitle('${String(title)}')`)
        },
    },
)
