import { Accessor } from '../Accessor'

// The button a story presses, and the state it reports.
export class ButtonAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            isDisabled: () => (this.element as HTMLButtonElement).disabled,
            size: () => {
                if (this.element.classList.contains('btn--sm')) return 'sm'
                if (this.element.classList.contains('standalone-btn')) return 'md'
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
