import { HiOutlineMenuAlt3 } from 'react-icons/hi'
import { CgClose } from 'react-icons/cg'
import { AppHooks } from '@shared-context'

/**
 * The menu button `Nav` falls back on: it opens the mobile menu, and closes it once open.
 *
 * @example
 * <DefaultBurger />
 */
export const DefaultBurger = () => {
    const { mobileMenuVisible, setMobileMenuVisible } = AppHooks.useContext()

    return !mobileMenuVisible ? (
        <HiOutlineMenuAlt3
            className="burger"
            aria-label="Extend Mobile Menu"
            onClick={() => setMobileMenuVisible(true)}
        />
    ) : (
        <CgClose
            className="burger"
            aria-label="Close Mobile Menu"
            onClick={() => setMobileMenuVisible(false)}
        />
    )
}
