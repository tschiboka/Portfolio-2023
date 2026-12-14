import { Accessor } from '../Accessor'

// The box a story draws, and the styles it carries.
export class BoxAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            padding: () => ({
                top: this.element.style.paddingTop,
                right: this.element.style.paddingRight,
                bottom: this.element.style.paddingBottom,
                left: this.element.style.paddingLeft,
            }),
            margin: () => this.element.style.margin,
            background: () => this.element.style.background,
            borderRadius: () => this.element.style.borderRadius,
            display: () => this.element.style.display,
        }
    }
}
