import { ToggleAccessor } from './Toggle.accessor'
import { Accessor } from '../Accessor'

/**
 * The toggle a story draws, and the press that flips it.
 *
 * @param label - the toggle's label, where it has one.
 */
export const Toggle = (label?: string | RegExp): ToggleAccessor => {
    const element = label
        ? Accessor.screen.getByLabelText(label)
        : Accessor.screen.getByRole('switch')
    return new ToggleAccessor(element, `Toggle(${label ? `'${String(label)}'` : 'switch'})`)
}
