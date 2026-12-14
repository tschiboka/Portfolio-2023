import { SocialLinks } from './SocialLinks'
import { SubNavTitle } from './SubNavTitle'
import { SubNav } from '../SubNav'

/**
 * The sub-navigation bar a page shows beneath its title, with the social links beside it.
 *
 * @example
 * <PageSubNav />
 */
export const PageSubNav = () => <SubNav title={<SubNavTitle />} links={<SocialLinks />} />
