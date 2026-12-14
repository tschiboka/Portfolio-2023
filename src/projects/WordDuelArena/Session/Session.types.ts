import type { ReactNode } from 'react'
import type { WdaClientSessionState, WdaWsRequest, WdaWsResponse } from '@common-types'
import type { Nullable, VoidFunction } from '@common-utils'

// Re-export shared constants with local names
export {
    WdaSessionStatuses as SessionStatuses,
    WdaMatchStatuses as MatchStatuses,
    WdaPlayerDerivedStatuses as PlayerDerivedStatus,
    WdaWsRequestTypes as WebSocketRequestType,
    WdaWsResponseTypes as WebSocketResponseType,
} from '@common-types'

// Re-export shared types with local names
export type {
    PlayerRole,
    OptionalPlayerRole,
    LastWordAttempt,
    WdaPublicPlayer as Player,
    WdaMatchPlayerStatus as MatchPlayerStatus,
    WdaMatch as Match,
    WdaUnsolvedLevelWord as UnsolvedLevelWord,
    WdaSolvedLevelWord as SolvedLevelWord,
    WdaPlayableLevelWord as PlayableLevelWord,
    WdaPlayableLevel as Level,
    WdaLevelWordStatus as LevelWordStatus,
    WdaClientSessionState as WebSocketSessionState,
    WdaWsRequest as WebSocketRequest,
    WdaWsResponse as WebSocketResponse,
} from '@common-types'

export type SessionDefault = { state: WdaClientSessionState }

// --- FE-only types ---

export type SessionProviderProps = { children: ReactNode }

export type SessionWebSocketProviderProps = { children: ReactNode }

export type SessionContextType = {
    sessionId: string
    deviceId: string
    allowKeyboardInput: boolean
    sessionState?: WdaClientSessionState
    setSessionState: (state: WdaClientSessionState) => void
}

export type DeviceIdStorage = {
    deviceId: string
}

export type WebSocketContextType = {
    lastState?: WdaWsResponse
    readyState: number
    errorMessage: Nullable<string>
    connect: VoidFunction
    send: (msg: WdaWsRequest) => void
}
