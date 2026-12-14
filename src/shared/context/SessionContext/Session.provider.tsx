import { useEffect, useState } from 'react'
import { isTruthy } from '@common-utils'
import { SessionContext } from './Session.context'
import { SessionStorage } from './Session.storage'
import { SessionQueries } from './Session.queries'
import type { Session, SessionContextValues, SessionProviderProps } from './SessionContext.types'

/**
 * Holds the session for the app: rehydrates it from storage, keeps it in step, and publishes it.
 *
 * @param props - the tree the provider wraps.
 * @returns the context provider, holding the session and its loading state.
 */
export const SessionProvider = ({ children }: SessionProviderProps) => {
    const [session, setSession] = useState<Session>()
    const [hasEnded, setHasEnded] = useState(false)
    const localSession = SessionStorage.getInstance().get() || {}

    const token = localSession?.token || session?.token
    const { data: sessionRehydrateData, ...sessionRehydrateResponse } = SessionQueries.useGet(
        token,
        session?.settings?.sessionHeartbeatInMs,
    )

    const isAuthLoading =
        !!token &&
        (sessionRehydrateResponse.isLoading || !session) &&
        !sessionRehydrateResponse.isError
    const isAuthenticated = isTruthy(session?.user)

    const contextValues: SessionContextValues = {
        session,
        isAuthLoading,
        isAuthenticated,
        hasEnded,
        setSession: (next?: Session) => {
            if (next) setHasEnded(false)
            setSession(next)
        },
        endSession: () => {
            SessionStorage.getInstance().drop()
            setSession(undefined)
            setHasEnded(true)
        },
    }

    useEffect(() => {
        if (session) SessionStorage.getInstance().set({ ...session })
    }, [session])

    useEffect(() => {
        const response = sessionRehydrateData

        if (token && sessionRehydrateResponse.isSuccess && response?.user) {
            const { user, settings } = response
            // eslint-disable-next-line react-hooks/set-state-in-effect -- adopts the session the rehydrate query returned
            setSession({ user, settings, token })
        }
    }, [token, sessionRehydrateResponse.isSuccess, sessionRehydrateData])

    return <SessionContext.Provider value={contextValues}>{children}</SessionContext.Provider>
}
