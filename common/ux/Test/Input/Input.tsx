import { within } from '@testing-library/react'
import { Accessor, TestError } from '../Accessor'

export class InputAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            value: () => (this.element as HTMLInputElement).value,
            isDisabled: () => (this.element as HTMLInputElement).disabled,
            type: () => (this.element as HTMLInputElement).type,
            autoComplete: () => (this.element as HTMLInputElement).autocomplete,
            errorMsg: () => {
                const wrapper = this.element.closest('.wrapped-component')
                return wrapper?.querySelector('[role="alert"]') ?? null
            },
        }
    }

    get Do() {
        return {
            ...super.Do,
            type: async (text: string) => {
                await Accessor.user.type(this.element, text)
                return this.element
            },
            clear: async () => {
                await Accessor.user.clear(this.element)
                return this.element
            },
            clearAndType: async (text: string) => {
                await Accessor.user.clear(this.element)
                await Accessor.user.type(this.element, text)
                return this.element
            },
            toggleReveal: async () => {
                const wrapper = this.element.parentElement

                if (!wrapper) throw TestError.notFound(this.context, 'reveal button')

                const reveal = within(wrapper).getByRole('button', {
                    name: 'Toggle password visibility',
                })

                await Accessor.user.click(reveal)
            },
        }
    }
}

export const Input = (label: string): InputAccessor => {
    const element = Accessor.screen.getByLabelText(label)
    return new InputAccessor(element, `Input('${label}')`)
}
