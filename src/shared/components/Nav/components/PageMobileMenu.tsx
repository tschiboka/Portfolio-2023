import { SocialLinks } from './SocialLinks'
import { MobileMenu } from '../MobileMenu'
import { NavDefaults } from '../Nav.defaults'
import { NavUtils } from '../Nav.utils'
import type { PageNavProps } from './PageNav.types'

/**
 * The menu a phone opens in place of the bar, carrying the same items and the social links.
 *
 * @param props - which set of items to show, and the page's own name.
 * @example
 * <PageMobileMenu variant="portfolio" pageName="Home" />
 */
export const PageMobileMenu = ({ variant, pageName }: PageNavProps) => {
    const isApp = variant === 'app'
    const items = isApp ? NavDefaults.apiMenu : NavDefaults.portfolioMenu

    return (
        <MobileMenu
            items={items}
            pageName={pageName}
            className={`MobileMenu--${variant}`}
            renderImage={NavUtils.getMenuItemImage}
            extras={
                <div className="social-links">
                    <SocialLinks />
                </div>
            }
        />
    )
}
