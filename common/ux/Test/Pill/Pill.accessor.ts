import { Accessor } from '../Accessor'

// The pill a story draws, and the tone it carries.
export class PillAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            label: () => this.element.textContent,
            color: () => {
                const cls = this.element.className
                const match = cls.match(/Pill--(?!outlined|solid)(\w+)/)
                return match?.[1] ?? null
            },
            variant: () => {
                if (this.element.classList.contains('Pill--solid')) return 'solid'
                if (this.element.classList.contains('Pill--outlined')) return 'outlined'
                return null
            },
        }
    }

    get Do() {
        return {
            ...super.Do,
        }
    }
}
