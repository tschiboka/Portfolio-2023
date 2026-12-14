import { IconAccessor } from './Icon.accessor'
import { Accessor } from '../Accessor'

/**
 * The icon a story draws, and the name it answers to.
 *
 * @param name - the icon's accessible name.
 */
export const Icon = (name: string): IconAccessor => {
    const element = Accessor.screen.getByRole('img', { name })
    return new IconAccessor(element, `Icon(${name})`)
}
