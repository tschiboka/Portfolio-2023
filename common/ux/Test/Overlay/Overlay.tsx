import { OverlayAccessor } from './Overlay.accessor'
import { Accessor } from '../Accessor'

/**
 * The overlay a story opens, and the panel it holds.
 *
 * @param label - the overlay's aria label.
 */
export const Overlay = (label: string): OverlayAccessor => {
    const element = Accessor.screen.getByLabelText(label)
    return new OverlayAccessor(element, `Overlay('${label}')`)
}
