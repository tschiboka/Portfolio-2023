import { FigureAccessor } from './Figure.accessor'
import { Accessor } from '../Accessor'

/**
 * The figure a story draws, and the caption it carries.
 *
 * @param label - the figure's aria label.
 */
export const Figure = (label: string): FigureAccessor => {
    const element = Accessor.screen.getByLabelText(label)
    return new FigureAccessor(element, `Figure('${label}')`)
}
