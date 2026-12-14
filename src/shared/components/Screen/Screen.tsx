import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ContentNavigator } from '@common-ux'
import { Paths } from '@common-utils'
import { PageNav, PageMobileMenu, PageSubNav } from '@shared-components/Nav'
import { Session, SessionUtils, AppHooks } from '@shared-context'
import { VisitQueries } from '@shared-queries'
import { ScreenStyles } from './Screen.styles'
import { ScreenConstants } from './Screen.constants'
import { Overlay } from '../Overlay'
import { Footer } from '../Footer'
import type { ScreenProps } from './Screen.types'
import './Screen.css'

/**
 * The frame every page sits in: navigation, the title, the content, and the footer.
 *
 * @param props - the page's title and path, which navigation to use, and what to wrap.
 * @example
 * <Screen title="Blog" path="/blog" pageName="Blog" variant="portfolio">
 *     <Article />
 * </Screen>
 */
export const Screen = ({
    children,
    title,
    path,
    pageName,
    variant,
    className,
    loginRequired = false,
    sideMenu,
    hideFooter,
    footerProps,
    hasContentNavigator = false,
    contentNavigatorDepth = ScreenConstants.contentNavigatorDepth,
}: ScreenProps) => {
    const { subMenuVisible } = AppHooks.useContext()
    const navigate = useNavigate()
    const location = useLocation()
    const { pathname } = location
    const { isAuthenticated, isAuthLoading, hasEnded } = Session.useContext()

    Session.useSessionEnded()
    VisitQueries.usePost(path)

    useEffect(() => {
        document.title = title
        window.scrollTo(0, 0)
    }, [title])

    useEffect(() => {
        const onLogin = pathname === Paths.Client.App.Login
        if (!loginRequired || isAuthLoading || isAuthenticated || onLogin || hasEnded) return

        void navigate(SessionUtils.buildLoginPath(location))
    }, [loginRequired, isAuthenticated, isAuthLoading, hasEnded, navigate, pathname, location])

    const getClassName = () => {
        const classes = ['Screen']
        if (className) classes.push(className)
        if (subMenuVisible) classes.push('Screen--submenu-open')
        return classes.join(' ')
    }

    return (
        <ContentNavigator showNavigator={hasContentNavigator} depth={contentNavigatorDepth}>
            <div className={getClassName()} style={ScreenStyles.shell}>
                {variant && pageName && <PageNav variant={variant} pageName={pageName} />}
                {variant && pageName && <PageMobileMenu variant={variant} pageName={pageName} />}
                <PageSubNav />
                {sideMenu}
                {children}
                {!hideFooter && <Footer path={path} {...footerProps} />}
                <Overlay />
            </div>
        </ContentNavigator>
    )
}
