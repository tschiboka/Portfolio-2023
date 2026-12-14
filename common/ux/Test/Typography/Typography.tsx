import { TypographyAccessor } from './Typography.accessor'
import { Accessor } from '../Accessor'

/**
 * The text a story draws, and the tone it carries.
 *
 * @param text - the text it renders.
 */
export const Typography = Object.assign(
    (text: string | RegExp): TypographyAccessor => {
        const element = Accessor.screen.getByText(text)
        return new TypographyAccessor(element, `Typography('${String(text)}')`)
    },
    {
        byLabel: (label: string | RegExp): TypographyAccessor => {
            const element = Accessor.screen.getByLabelText(label)
            return new TypographyAccessor(element, `Typography.byLabel('${String(label)}')`)
        },
    },
)
