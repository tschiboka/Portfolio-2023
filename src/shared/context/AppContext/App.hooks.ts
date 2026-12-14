import { AppContext } from './App.context'

/**
 * The app's one entry point to its UI state, so a reader never reaches for the context itself.
 */
export const AppHooks = {
    useContext: AppContext.Use,
}
