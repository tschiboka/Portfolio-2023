import { SessionContext } from './Session.context'

/**
 * The session context's one entry point, so a reader never reaches for the context itself.
 */
export const SessionHooks = {
    useContext: SessionContext.Use,
}
