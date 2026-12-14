import { BsThreeDotsVertical } from 'react-icons/bs'
import { Link } from '@common-ux'
import { Chevron } from './Chevron'
import { Nav } from '../Nav'
import { NavUtils } from '../Nav.utils'
import { AccessGuard } from '../../AccessGuard'
import type { NavMenuProps } from './NavMenu.types'

/**
 * The desktop menu: one list of guarded items, plus the toggle that opens a submenu in place.
 *
 * @param props - the items, the current page, and the handlers the menu forwards.
 * @example
 * <NavMenu items={items} pageName="Home" onItemClick={handleClick} />
 */
export const NavMenu = ({
    items,
    pageName,
    isLoading,
    submenu,
    renderImage,
    onItemClick,
    onSubmenuToggle,
    ...navProps
}: NavMenuProps) => {
    // Render empty nav while loading to prevent items popping in
    if (isLoading) return <Nav {...navProps}>{[]}</Nav>

    return (
        <Nav {...navProps}>
            {items.map((item) =>
                item.showSubmenuToggle ? (
                    <li key="submenu-toggle" onClick={onSubmenuToggle}>
                        <BsThreeDotsVertical aria-label="Toggle Submenu Visibility" />
                    </li>
                ) : (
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
                            id={item.label}
                            className={NavUtils.isHighlighted(item, pageName, submenu)}
                            onClick={() => onItemClick?.(item)}
                        >
                            <Link to={item?.path || ''}>
                                {item.image && renderImage?.(item.image)}
                                <span>{item.label}</span>
                                <Chevron item={item} submenu={submenu} />
                            </Link>
                        </li>
                    </AccessGuard>
                ),
            )}
        </Nav>
    )
}
