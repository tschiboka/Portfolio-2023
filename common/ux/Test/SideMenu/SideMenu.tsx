import { render, screen } from '@testing-library/react'
import { SideMenuAccessor } from './SideMenu.accessor'
import { SideMenu as SideMenuComponent } from '../../SideMenu'
import type { SideMenuProps } from '../../SideMenu'

/**
 * The side menu a story opens, and the items it lists.
 *
 * @param label - the menu's accessible name, where it has one.
 */
export const SideMenu = Object.assign(
    (label?: string): SideMenuAccessor => {
        const element = label
            ? screen.getByRole('complementary', { name: label })
            : screen.getByRole('complementary')
        return new SideMenuAccessor(element, label ? `SideMenu('${label}')` : 'SideMenu()')
    },
    {
        Set: {
            mock: (props: SideMenuProps) => render(<SideMenuComponent {...props} />),
        },
    },
)
