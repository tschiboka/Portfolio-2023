import { Accessor } from '../Accessor'

// The code block a story draws, and the parts it shows.
export class CodeAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            header: () => this.element.querySelector('.Code__header'),
            fileName: () => this.element.querySelector('.Code__file-name'),
            language: () => this.element.querySelector('.Code__language'),
            highlighter: () => this.require('pre'),
            highlighterCode: () => this.require('pre > code'),
            copyIcon: () => this.require('.Code__copy-icon'),
            copyMessage: () => this.element.querySelector('.Code__copy-message'),
        }
    }

    get Do() {
        return {
            ...super.Do,
            clickCopyIcon: async () => await Accessor.user.click(this.Get.copyIcon()),
        }
    }
}
