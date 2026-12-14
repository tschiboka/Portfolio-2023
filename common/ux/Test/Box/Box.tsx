import { BoxAccessor } from './Box.accessor'
import { Accessor } from '../Accessor'

/**
 * The box a story draws, and the styles it carries.
 *
 * @param label - the box's aria label.
 */
export const Box = (label: string): BoxAccessor => {
    const element = Accessor.screen.getByLabelText(label)
    return new BoxAccessor(element, `Box('${label}')`)
}
