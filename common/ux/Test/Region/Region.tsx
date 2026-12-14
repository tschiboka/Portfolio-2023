import { RegionAccessor } from './Region.accessor'
import { Accessor } from '../Accessor'

/**
 * The region a story draws, and the section it holds.
 *
 * @param label - the region's aria label.
 */
export const Region = (label: string): RegionAccessor => {
    const element = Accessor.screen.getByLabelText(label)
    return new RegionAccessor(element, `Region('${label}')`)
}
