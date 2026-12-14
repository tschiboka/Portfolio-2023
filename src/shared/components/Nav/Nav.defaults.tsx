import { NavData } from './Nav.data'
import { NavUtils } from './Nav.utils'

/**
 * What the navigation starts with: the two menus, and each flattened into one list per level.
 */
export const NavDefaults = {
    apiMenu: NavData.apiMenu,
    portfolioMenu: NavData.portfolioMenu,
    apiMenuGroups: NavUtils.collectMenuGroups(NavData.apiMenu),
    portfolioMenuGroups: NavUtils.collectMenuGroups(NavData.portfolioMenu),
}
