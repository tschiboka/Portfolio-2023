import { Accessor } from '../Accessor'

// The text a story draws, and the tone it carries.
export class TypographyAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            tone: () => {
                const cls = this.element.className
                const tones = ['muted', 'info', 'success', 'warning', 'error']
                return tones.find((t) => cls.includes(`typo--${t}`)) ?? 'default'
            },
        }
    }
}
