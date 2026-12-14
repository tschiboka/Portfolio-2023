import { FormAccessor } from './Form.accessor'
import { Accessor } from '../Accessor'

/**
 * The form a story submits, and the fields it holds.
 *
 * @param label - the form's accessible name.
 */
export const Form = (label: string): FormAccessor => {
    const element = Accessor.screen.getByRole('form', { name: label })
    return new FormAccessor(element, `Form('${label}')`)
}
