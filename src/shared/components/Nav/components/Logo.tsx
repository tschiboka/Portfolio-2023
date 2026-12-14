import iconDark from '@shared-assets/icon.svg'
import iconLight from '@shared-assets/icon-light.svg'
import { AppHooks } from '@shared-context'

/**
 * The site's mark, picking the icon the current theme reads on.
 *
 * @example
 * <Logo />
 */
export const Logo = () => {
    const { themeMode } = AppHooks.useContext()
    const icon = themeMode === 'dark' ? iconDark : iconLight

    return <img className="t-logo" src={icon} alt="Logo" title="Home Page" />
}
