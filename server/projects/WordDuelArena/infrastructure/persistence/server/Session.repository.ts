import { SessionConstants } from '../../../config/constants'
import type { Session, Sessions, SessionState } from '../../../WordDuelArena.types'

export const SessionRepository = {
    All: {} as Sessions,
    Get: (sessionId: string): Session => {
        if (!SessionRepository.All[sessionId])
            SessionRepository.All[sessionId] = {
                id: sessionId,
                state: SessionRepository.getDefaultState(sessionId),
                connections: new Set(),
            }

        return SessionRepository.All[sessionId]
    },
    CleanupIfEmpty: (sessionId: string): void => {
        const session = SessionRepository.All[sessionId]
        if (session && session.connections.size === 0) delete SessionRepository.All[sessionId]
    },
    getDefaultState: (id: string): SessionState => ({
        id,
        players: {
            player1: null,
            player2: null,
        },
        status: SessionConstants.statuses.LOBBY,
        level: null,
        currentMatch: null,
        previousMatches: [],
    }),
}
