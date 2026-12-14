import { useState } from 'react'
import { Maybe } from 'monet'
import { isNonEmpty } from '@common-utils'
import { Session, AppHooks } from '@shared-context'
import { Logo } from './Logo'
import { NavMenu } from './NavMenu'
import { MenuItem, SubmenuState } from '../Nav.types'
import { Submenu } from '../Submenu'
import { NavDefaults } from '../Nav.defaults'
import { NavUtils } from '../Nav.utils'
import type { PageNavProps } from './PageNav.types'

/**
 * The page's navigation: the desktop bar, the submenu that follows it, and the phone menu.
 *
 * @param props - which set of items to show, and the page's own name.
 * @example
 * <PageNav variant="portfolio" pageName="Home" />
 */
export const PageNav = ({ variant, pageName }: PageNavProps) => {
    const { mainMenuVisible, subMenuVisible, setSubMenuVisible } = AppHooks.useContext()
    const [submenuStack, setSubmenuStack] = useState<SubmenuState[]>([])

    const isApp = variant === 'app'
    const items = isApp ? NavDefaults.apiMenu : NavDefaults.portfolioMenu

    const handleItemClick = (item: MenuItem) =>
        Maybe.fromNull(item.submenu).cata(
            () => setSubmenuStack([]),
            (sub) => {
                if (submenuStack[0]?.parentLabel === item.label) setSubmenuStack([])
                else
                    setSubmenuStack([
                        {
                            parentLabel: item.label,
                            options: sub,
                            extended: false,
                        },
                    ])
            },
        )

    const sessionContext = Session.useContext()
    const isAuthLoading = isApp ? sessionContext.isAuthLoading : false

    return (
        <>
            <NavMenu
                items={items}
                pageName={pageName}
                visible={isApp ? true : mainMenuVisible}
                isLoading={isApp ? isAuthLoading : false}
                submenu={submenuStack?.[0]}
                renderImage={NavUtils.getMenuItemImage}
                onItemClick={handleItemClick}
                onSubmenuToggle={() => setSubMenuVisible(!subMenuVisible)}
                logo={<Logo />}
            />
            {isApp && isNonEmpty(submenuStack) && (
                <Submenu
                    key={submenuStack[0].parentLabel}
                    submenu={submenuStack[0]}
                    submenuStack={submenuStack}
                    setSubmenuStack={setSubmenuStack}
                    pageName={pageName}
                />
            )}
        </>
    )
}
