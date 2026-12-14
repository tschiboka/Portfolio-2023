import { Accessor } from '../Accessor'
import { InputAccessor } from '../Input'
import { ButtonAccessor } from '../Button'
import { CheckboxAccessor } from '../Checkbox'
import { RadioAccessor } from '../Radio'
import { DateInputAccessor } from '../DateInput'
import { SearchInputAccessor } from '../SearchInput'
import type { Nullable } from '@common-utils'

// The form a story submits, and the fields it holds.
export class FormAccessor extends Accessor {
    Button = (name: string | RegExp): ButtonAccessor => {
        const element = this.scope.getByRole('button', { name })
        return new ButtonAccessor(element, `${this.context}.Button('${String(name)}')`)
    }

    Checkbox = (name: string | RegExp): CheckboxAccessor => {
        const element = this.scope.getByRole('checkbox', { name })
        return new CheckboxAccessor(element, `${this.context}.Checkbox('${String(name)}')`)
    }

    Date = (label: string): DateInputAccessor => {
        const element = this.scope.getByLabelText(label)
        return new DateInputAccessor(element, `${this.context}.Date('${label}')`)
    }

    Input = (label: string): InputAccessor => {
        const element = this.scope.getByLabelText(label)
        return new InputAccessor(element, `${this.context}.Input('${label}')`)
    }

    Radio = (name: string | RegExp): RadioAccessor => {
        const element = this.scope.getByRole('radio', { name })
        return new RadioAccessor(element, `${this.context}.Radio('${String(name)}')`)
    }

    Search = (label: string): SearchInputAccessor => {
        const element = this.scope.getByLabelText(label)
        return new SearchInputAccessor(element, `${this.context}.Search('${label}')`)
    }

    get Get() {
        return {
            ...super.Get,
            byTestId: (id: string): HTMLElement => this.scope.getByTestId(id),
            errorMsg: () => this.scope.queryByRole('alert'),
            errorMsgs: (): HTMLElement[] => this.scope.getAllByRole('alert'),
            fieldset: (name: string | RegExp): HTMLElement =>
                this.scope.getByRole('group', { name }),
            submitErrorMsg: (): Nullable<HTMLElement> =>
                this.element.querySelector('.submit-error-message'),
        }
    }

    get Do() {
        return {
            ...super.Do,
            submit: async () => {
                const buttons = this.scope.getAllByRole('button')
                const submit = buttons.find((b) => (b as HTMLButtonElement).type === 'submit')
                if (!submit) throw Accessor.Errors.notFound(this.context, 'submit button')
                await Accessor.user.click(submit)
            },
        }
    }
}
