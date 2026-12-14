import logo from '@shared-assets/icon-light.svg'
import { FaFacebookF } from 'react-icons/fa'
import { TbBrandGithubFilled } from 'react-icons/tb'
import { TfiLinkedin } from 'react-icons/tfi'
import { MdCopyright } from 'react-icons/md'
import { Paths } from '@common-utils'
import { Link, Paragraph } from '@common-ux'
import { Breadcrumb, VersionBadge } from './components'
import type { FooterProps } from './Footer.types'
import './Footer.scss'

/**
 * The page footer: identity, breadcrumb, social links and the release badge.
 *
 * @param props - the route the breadcrumb reads, the visit count it shows, and the page's info.
 * @example
 * <Footer path={path} visitsPreLoaded={0} visitCount={0} info={info} />
 */
export const Footer = ({ path, visitsPreLoaded, visitCount, info }: FooterProps) => {
    const date = new Date()
    const year = date.getFullYear()
    return (
        <footer className="Footer">
            <div className="logo-wrapper">
                <img src={logo} alt="Logo" />
            </div>
            <span className="name">
                <span>Tivadar&nbsp;</span>
                <span>Debnar</span>
            </span>
            <Breadcrumb path={path} visitsPreLoaded={visitsPreLoaded} visitCount={visitCount} />
            <div className="social-links">
                <Link href="https://www.facebook.com/tschiboka/">
                    <FaFacebookF title="Facebook Link" />
                </Link>
                <Link href="https://github.com/tschiboka">
                    <TbBrandGithubFilled title="Github Link" />
                </Link>
                <Link href="https://www.linkedin.com/in/tivadar-debnar/">
                    <TfiLinkedin title="LinkedIn Link" />
                </Link>
            </div>
            <Paragraph className="copyright">
                <MdCopyright className="copyright__icon" />
                <time>
                    <Link to={Paths.Client.Portfolio.Clock}>{year}</Link>
                </time>
                <span className="copyright__pipe">|</span>
                <VersionBadge />
                <span className="copyright__pipe">|</span>
                Tivadar Debnar. All rights reserved.{' '}
            </Paragraph>
            <div className="additional-info">{info}</div>
        </footer>
    )
}
