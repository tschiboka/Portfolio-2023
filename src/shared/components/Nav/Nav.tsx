import { DefaultBurger } from './components'
import { NavProps } from './Nav.types'
import './Nav.styles.css'

/**
 * The site's top bar: the logo, a burger of the caller's choosing, and the nav items it wraps.
 *
 * @param props - what to show, and the handlers the bar forwards to its header.
 * @example
 * <Nav logo={<Logo />} ariaLabel="Main">
 *     <NavMenu items={items} />
 * </Nav>
 */
export const Nav = ({
    visible = true,
    children,
    className,
    ariaLabel,
    style,
    logo,
    burger,
    onClick,
    onMouseEnter,
    onMouseLeave,
    onKeyDown,
    onFocus,
    onBlur,
}: NavProps) => {
    if (!visible) return null

    return (
        // Region's Header wraps children, breaking this header's flex layout.
        // eslint-disable-next-line standards/no-raw-semantic-jsx
        <header
            className={`Header${className ? ` ${className}` : ''}`}
            aria-label={ariaLabel}
            style={style}
            onClick={onClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onKeyDown={onKeyDown}
            onFocus={onFocus}
            onBlur={onBlur}
        >
            {logo ?? null}
            {burger ?? <DefaultBurger />}
            {/* List wraps every item in an <li>, but NavMenu needs per-item onClick. */}
            {/* eslint-disable-next-line standards/no-raw-semantic-jsx */}
            <ul className="nav_links">{children}</ul>
        </header>
    )
}
