import { Accessor } from '../Accessor'

// The icon a story draws, and the name it answers to.
export class IconAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            paths: () => this.element.querySelectorAll('path').length,
            size: () => Number(this.element.getAttribute('width')),
            stroke: () => this.element.getAttribute('stroke'),
        }
    }
}
