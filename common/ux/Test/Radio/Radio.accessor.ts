import { Accessor } from '../Accessor'

// The radio a form shows, and the choice it takes.
export class RadioAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            isChecked: () => (this.element as HTMLInputElement).checked,
            isDisabled: () => (this.element as HTMLInputElement).disabled,
        }
    }

    get Do() {
        return {
            ...super.Do,
            select: async () => await Accessor.user.click(this.element),
        }
    }
}
