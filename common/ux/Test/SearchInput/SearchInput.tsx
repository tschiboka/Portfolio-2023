import { SearchInputAccessor } from './SearchInput.accessor'
import { Accessor } from '../Accessor'

/**
 * The search field a story draws, and the options it offers.
 *
 * @param label - the field's label.
 */
export const SearchInput = (label: string): SearchInputAccessor => {
    const element = Accessor.screen.getByLabelText(label)
    return new SearchInputAccessor(element, `SearchInput('${label}')`)
}
