import { Accessor } from '../Accessor'

// The checkbox a form shows, and the tick it takes.
export class CheckboxAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            isChecked: () => (this.element as HTMLInputElement).checked,
            isDisabled: () => (this.element as HTMLInputElement).disabled,
            errorMsg: () => {
                const wrapper = this.element.closest('.checkbox-field')
                return wrapper?.querySelector('[role="alert"]') ?? null
            },
        }
    }

    get Do() {
        return {
            ...super.Do,
            toggle: async () => await Accessor.user.click(this.element),
        }
    }
}
