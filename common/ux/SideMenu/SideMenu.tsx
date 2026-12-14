import { IoMdClose } from 'react-icons/io'
import { Const } from '@common-ux/Const'
import { SideMenuProps } from './SideMenu.types'
import './SideMenu.styles.css'

/**
 * The menu that stands beside the content it navigates.
 *
 * @param props - what the element is given.
 * @example
 * <SideMenu items={items} onClose={close} />
 */
export const SideMenu = ({
    items,
    visible = true,
    onClose,
    className,
    ariaLabel,
    style,
}: SideMenuProps) => {
    if (!visible) return null

    return (
        <aside
            className={`SideMenu${className ? ` ${className}` : ''}`}
            aria-label={ariaLabel ?? 'Side menu'}
            style={{ zIndex: Const.ZIndex.sticky, ...style }}
        >
            <div className="SideMenu__line" />
            {items.map((item) => (
                <div
                    key={item.label}
                    className={`SideMenu__item${item.highlighted ? ' SideMenu__item--highlighted' : ''}`}
                    title={item.label}
                    onClick={item.onClick}
                >
                    {item.icon}
                    {item.badge && <span className="SideMenu__badge">{item.badge}</span>}
                </div>
            ))}
            {onClose && (
                <div className="SideMenu__item" title="Close Menu" onClick={onClose}>
                    <IoMdClose />
                </div>
            )}
        </aside>
    )
}
