import { Accessor } from '../Accessor'

// The toggle a story draws, and the press that flips it.
export class ToggleAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            active: () => this.element.getAttribute('aria-checked') === 'true',
            role: () => this.element.getAttribute('role'),
        }
    }

    get Do() {
        return {
            ...super.Do,
            toggle: async (): Promise<void> => await Accessor.user.click(this.element),
        }
    }
}
