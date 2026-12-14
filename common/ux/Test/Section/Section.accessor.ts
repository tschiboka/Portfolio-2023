import { isDefined } from '@common-utils'
import { Accessor } from '../Accessor'

// The region a story draws, and the header that opens it.
export class SectionAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            isOpen: () => {
                const header = this.element.querySelector('.region__header')
                return header?.getAttribute('aria-expanded') === 'true'
            },
            isExpandable: () => isDefined(this.element.querySelector('[aria-expanded]')),
            title: () => this.element.querySelector('.region__title')?.textContent ?? null,
            icon: () => this.element.querySelector('.region__icon'),
            content: () => this.element.querySelector('.region__content'),
        }
    }

    get Do() {
        return {
            ...super.Do,
            toggle: async () => {
                const header = this.require('[aria-expanded]')
                await Accessor.user.click(header)
            },
        }
    }
}
