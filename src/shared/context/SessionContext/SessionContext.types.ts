import type { ReactNode } from 'react'
import type { SettingsResource, UserResource } from '@api/app'
import type { VoidFunction } from '@common-utils'

export type Session = {
    user?: UserResource
    settings?: SettingsResource
    token?: string
}

export type SessionContextValues = {
    session?: Session
    isAuthLoading: boolean
    isAuthenticated: boolean
    /** True once a refusal has ended the session, so its own redirect is not second-guessed. */
    hasEnded: boolean
    setSession: (session?: Session) => void
    /** Drops the session and records that it ended, rather than never having begun. */
    endSession: VoidFunction
}

/** What `SessionProvider` wraps, which is the app below it. */
export type SessionProviderProps = {
    children: ReactNode
}

/** Why a reader was sent to Login, carried in the history entry rather than in the address. */
export type SessionLocationState = {
    reason?: string
}
