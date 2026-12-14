import { ContextBuilder, Functions } from '@common-utils'
import type { SessionContextValues } from './SessionContext.types'

/**
 * The session the app reads everywhere: who is signed in, and whether the check has settled.
 *
 * @default session undefined, neither loading nor authenticated, with a no-op setter
 */
export const SessionContext = ContextBuilder.CreateContext<SessionContextValues>('Session', {
    session: undefined,
    isAuthLoading: false,
    isAuthenticated: false,
    hasEnded: false,
    setSession: Functions.noop,
    endSession: Functions.noop,
})
