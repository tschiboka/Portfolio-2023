import { Accessor } from '../Accessor'

// The side menu a story opens, and the items it lists.
export class SideMenuAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            items: () => this.element.querySelectorAll('.SideMenu__item'),
            item: (title: string) => this.scope.getByTitle(title),
            badge: () => this.element.querySelector('.SideMenu__badge'),
            badges: () => this.element.querySelectorAll('.SideMenu__badge'),
            closeButton: () => this.scope.getByTitle('Close Menu'),
            highlighted: () => this.element.querySelector('.SideMenu__item--highlighted'),
        }
    }

    get Do() {
        return {
            ...super.Do,
            clickItem: async (title: string) => await Accessor.user.click(this.Get.item(title)),
            close: async () => await Accessor.user.click(this.Get.closeButton()),
        }
    }
}
