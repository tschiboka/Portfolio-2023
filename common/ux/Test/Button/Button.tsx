import { ButtonAccessor } from './Button.accessor'
import { LinkButtonAccessor } from './LinkButton.accessor'
import { Accessor } from '../Accessor'

/**
 * The button a story presses, and the state it reports.
 *
 * @param name - the button's accessible name.
 */
export const Button = Object.assign(
    (name: string | RegExp): ButtonAccessor => {
        const element = Accessor.screen.getByRole('button', { name })
        return new ButtonAccessor(element, `Button('${String(name)}')`)
    },
    {
        Link: (name: string | RegExp): LinkButtonAccessor => {
            const element = Accessor.screen.getByRole('link', { name })
            return new LinkButtonAccessor(element, `Button.Link('${String(name)}')`)
        },
    },
)
