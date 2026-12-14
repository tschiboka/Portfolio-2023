import { ContextBuilder, Functions } from '@common-utils'
import type { AppContextValues } from './App.types'

/**
 * The app's UI state: the theme, which menu is open, and what the overlay shows.
 *
 * @default dark, the main menu open, every other panel closed, with no-op setters
 */
export const AppContext = ContextBuilder.CreateContext<AppContextValues>('App', {
    themeMode: 'dark',
    mainMenuVisible: true,
    mobileMenuVisible: false,
    subMenuVisible: false,
    overlayVisible: false,
    overlayContent: null,
    setThemeMode: Functions.noop,
    setMainMenuVisible: Functions.noop,
    setMobileMenuVisible: Functions.noop,
    setSubMenuVisible: Functions.noop,
    setOverlayVisible: Functions.noop,
    setOverlayContent: Functions.noop,
})
