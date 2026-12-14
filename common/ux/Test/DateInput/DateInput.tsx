import { DateInputAccessor } from './DateInput.accessor'
import { Accessor } from '../Accessor'

/**
 * The date field a story opens, and the calendar it shows.
 *
 * @param label - the field's label.
 */
export const DateInput = (label: string): DateInputAccessor => {
    const element = Accessor.screen.getByLabelText(label)
    return new DateInputAccessor(element, `DateInput('${label}')`)
}
