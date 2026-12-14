import { InputAccessor } from './Input.accessor'
import { Accessor } from '../Accessor'

/**
 * The input a form shows, and the value it holds.
 *
 * @param label - the field's label.
 */
export const Input = (label: string): InputAccessor => {
    const element = Accessor.screen.getByLabelText(label)
    return new InputAccessor(element, `Input('${label}')`)
}
