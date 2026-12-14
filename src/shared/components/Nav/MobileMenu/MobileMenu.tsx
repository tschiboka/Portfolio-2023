/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { useEffect, useState } from 'react'
import { BiChevronRight } from 'react-icons/bi'
import { BsSun, BsMoonStars } from 'react-icons/bs'
import { append, dropLast } from 'ramda'
import { AppHooks } from '@shared-context'
import { Const, Link, Toggle } from '@common-ux'
import { MenuItem } from '../Nav.types'
import { NavUtils } from '../Nav.utils'
import { AccessGuard } from '../../AccessGuard'
import type { KeyboardEvent } from 'react'
import type { MobileMenuProps } from './MobileMenu.types'
import './MobileMenu.styles.css'

/**
 * The phone menu: walks the item tree a level at a time, with the theme toggle in its footer.
 *
 * @param props - the items, the page name, and the extras the menu renders.
 * @example
 * <MobileMenu items={items} pageName="Home" />
 */
export const MobileMenu = ({
    items,
    pageName,
    className,
    renderImage,
    extras,
}: MobileMenuProps) => {
    const { mobileMenuVisible, setMobileMenuVisible, themeMode, setThemeMode } =
        AppHooks.useContext()

    const rootMenu = items.filter((item) => !item.showSubmenuToggle)

    const [menuStack, setMenuStack] = useState<Array<MenuItem[]>>([rootMenu])
    const [submenuStack, setSubmenuStack] = useState<Array<string>>([])

    useEffect(() => {
        if (mobileMenuVisible) document.body.style.overflow = 'hidden'
        else document.body.style.overflow = ''

        return () => void (document.body.style.overflow = '')
    }, [mobileMenuVisible])

    if (!mobileMenuVisible) return null

    const handleSubmenuClick = (menu: MenuItem[]) => setMenuStack(append(menu)(menuStack))

    const handleBackClick = () => {
        setMenuStack(dropLast(1, menuStack))
        setSubmenuStack(dropLast(1, submenuStack))
    }

    const handleBackKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
        if (event.key === 'Enter' || event.key === ' ') handleBackClick()
    }

    const handleItemClick = (item: MenuItem) => {
        if (item.submenu) handleSubmenuClick(item.submenu)
        if (item.path) setMobileMenuVisible(false)
        setSubmenuStack(append(item.label)(submenuStack))
    }

    return (
        <menu
            className={`MobileMenu${className ? ` ${className}` : ''}`}
            style={{ zIndex: Const.ZIndex.dropdown }}
        >
            <div className="MobileMenu__items">
                {menuStack[menuStack.length - 1].map((item) => (
                    <AccessGuard
                        guards={[
                            {
                                when: { type: 'capability', capabilities: item.allowCapabilities },
                                then: { mode: 'hidden' },
                            },
                            {
                                when: { type: 'feature', features: item.allowedFeatures },
                                then: { mode: 'hidden' },
                            },
                        ]}
                        key={item.label}
                    >
                        <li
                            className={NavUtils.isHighlighted(item, pageName)}
                            onClick={() => handleItemClick(item)}
                        >
                            <Link to={item?.path || ''}>
                                {item.image && renderImage?.(item.image)}
                                {item.label}
                                {item.submenu && (
                                    <div className="chevron-wrapper">
                                        <BiChevronRight className="chevron" />
                                    </div>
                                )}
                            </Link>
                        </li>
                    </AccessGuard>
                ))}
                {menuStack.length > 1 && (
                    <li
                        key="back"
                        className="link"
                        role="button"
                        tabIndex={0}
                        onClick={handleBackClick}
                        onKeyDown={handleBackKeyDown}
                    >
                        Back
                    </li>
                )}
            </div>
            <div className="MobileMenu__extras">
                <div className="theme-toggle" title="Toggle Colour Theme">
                    <Toggle
                        handleClick={() => setThemeMode(themeMode === 'dark' ? 'light' : 'dark')}
                        active={themeMode === 'dark'}
                    >
                        {themeMode === 'dark' ? (
                            <BsSun className="theme-icon" />
                        ) : (
                            <BsMoonStars className="theme-icon" />
                        )}
                    </Toggle>
                </div>
                {extras}
            </div>
        </menu>
    )
}
