import SantaHat from '@projects/assets/xmas/santa_hat.png'
import { Regexp, Strings } from '@common-utils'
import { MenuItem, SubmenuState } from './Nav.types'
import type { Optional } from '@common-utils'

/**
 * True where a path is a blog path, and so belongs to an article.
 *
 * @param path - the route to read.
 * @returns whether the route is an article's.
 */
const isArticle = (path: Optional<string>): boolean => Regexp.BlogPath.test(path || '')

/**
 * Answers the class a menu label earns against the current page.
 *
 * @param label - the item's label.
 * @param pageName - the page the reader is on.
 * @returns `active` where the two name the same page, and an empty string otherwise.
 */
const isActive = (label: string, pageName: string) =>
    Strings.equalIgnoreCase(label, pageName) ? 'active' : ''

/**
 * Answers the class an item earns, which follows the open submenu before the page.
 *
 * @param item - the item being rendered.
 * @param pageName - the page the reader is on.
 * @param submenu - the submenu state, where the item sits inside one.
 * @returns `active` for the current item or submenu parent, and an empty string otherwise.
 */
const isHighlighted = (item: MenuItem, pageName: string, submenu?: SubmenuState) =>
    submenu ? (submenu.parentLabel === item?.label ? 'active' : '') : isActive(item.label, pageName)

/**
 * Flattens the menu into one list per level, so a flatmap can search every submenu at once.
 *
 * @param menu - the level to collect, with its submenus.
 * @returns the level itself, then each level beneath it.
 */
const collectMenuGroups = (menu: MenuItem[]): MenuItem[][] => [
    menu,
    ...menu.filter((item) => item.submenu).flatMap((item) => collectMenuGroups(item.submenu!)),
]

/**
 * Answers the seasonal image an item names, or nothing where the name is not one.
 *
 * @param imageName - the name the item carries.
 * @returns the element to render, or `null` where the name is unknown.
 */
const getMenuItemImage = (imageName: string) => {
    switch (imageName) {
        case 'xmas_hat':
            return <img className="xmas-hat" src={SantaHat} alt="Xmas Hat" />
        default:
            return null
    }
}

export const NavUtils = {
    isArticle,
    isActive,
    isHighlighted,
    collectMenuGroups,
    getMenuItemImage,
}
