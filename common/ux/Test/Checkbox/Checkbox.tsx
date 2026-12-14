import { CheckboxAccessor } from './Checkbox.accessor'
import { Accessor } from '../Accessor'

/**
 * The checkbox a form shows, and the tick it takes.
 *
 * @param name - its accessible name.
 */
export const Checkbox = (name: string | RegExp): CheckboxAccessor => {
    const element = Accessor.screen.getByRole('checkbox', { name })
    return new CheckboxAccessor(element, `Checkbox('${String(name)}')`)
}
