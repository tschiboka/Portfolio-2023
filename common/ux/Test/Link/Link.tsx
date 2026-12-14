import { LinkAccessor } from './Link.accessor'
import { Accessor } from '../Accessor'

/**
 * The link a story draws, and where it points.
 *
 * @param name - its accessible name.
 */
export const Link = (name: string | RegExp): LinkAccessor => {
    const element = Accessor.screen.getByRole('link', { name })
    return new LinkAccessor(element, `Link('${String(name)}')`)
}
