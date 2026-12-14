import { HeadingAccessor } from './Heading.accessor'
import { Accessor } from '../Accessor'
import type { HeadingLevel } from './Heading.types'

/**
 * The heading a story draws, and the level it reads at.
 *
 * @param name - the text it renders.
 * @param level - the level it reads at, where the story fixes one.
 */
export const Heading = (name: string | RegExp, level?: HeadingLevel): HeadingAccessor => {
    const element = Accessor.screen.getByRole('heading', { name, level })
    return new HeadingAccessor(element, `Heading('${String(name)}'${level ? `, ${level}` : ''})`)
}
