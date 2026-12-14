import { PillAccessor } from './Pill.accessor'
import { Accessor } from '../Accessor'

/**
 * The pill a story draws, and the tone it carries.
 *
 * @param label - its text or aria label.
 */
export const Pill = Object.assign(
    (label: string | RegExp): PillAccessor => {
        const element = Accessor.screen.getByText(label)
        return new PillAccessor(element, `Pill('${String(label)}')`)
    },
    {
        ByLabel: (ariaLabel: string | RegExp): PillAccessor => {
            const element = Accessor.screen.getByLabelText(ariaLabel)
            return new PillAccessor(element, `Pill.ByLabel('${String(ariaLabel)}')`)
        },
    },
)
