import { WdaWsResponseTypes } from '@common-types/projects/wda'
import { validateSession } from './validation'
import type { Nullable } from '@common-utils'
import type {
    WdaClientSessionState,
    WdaPublicPlayer,
    WdaPlayableLevelWord,
    WdaWsResponse,
} from '@common-types/projects/wda'
import type { DeviceWebSocket } from './WS.types'
import type {
    Session,
    SessionState,
    Player,
    PlayerRole,
    LevelWord,
} from '../../WordDuelArena.types'

export const BroadcastService = {
    broadcast: (session: Session) => {
        const connections = session.connections as Set<DeviceWebSocket>

        connections.forEach((ws) => {
            if (ws.readyState !== ws.OPEN) return

            const payload: WdaWsResponse = {
                type: WdaWsResponseTypes.STATE_UPDATE,
                payload: BroadcastService.transformForClient(session.state, ws.deviceId),
            }

            ws.send(JSON.stringify(payload))
        })
    },
    sendError: (session: Session, deviceId: string, message: string) => {
        const connections = Array.from(session.connections as Set<DeviceWebSocket>)
        const target = connections.find(
            (ws) => ws.deviceId === deviceId && ws.readyState === ws.OPEN,
        )

        if (!target) return

        const response: WdaWsResponse = {
            type: WdaWsResponseTypes.ERROR,
            message,
        }

        target.send(JSON.stringify(response))
    },
    commit: (session: Session, nextState: SessionState, deviceId?: string) => {
        if (nextState === session.state) return
        const { error } = validateSession(nextState)

        if (error) {
            console.log('Session state validation failed:', error.details[0].message)

            if (deviceId) BroadcastService.sendError(session, deviceId, error.details[0].message)

            return
        }

        session.state = nextState
        BroadcastService.broadcast(session)
    },
    toPublicPlayer: (player: Nullable<Player>): Nullable<WdaPublicPlayer> =>
        player ? { connected: player.connected, lastActive: player.lastActive } : null,
    toPlayableLevelWord: (word: LevelWord): WdaPlayableLevelWord => {
        if (word.status === 'SOLVED')
            return { status: 'SOLVED', word: word.word, solvedBy: word.solvedBy }

        const mask = [...word.mask]
            .map((ch, i) => (word.hintIndices.includes(i) ? word.word[i] : ch))
            .join('')

        return {
            status: 'UNSOLVED',
            mask,
            hintIndices: word.hintIndices,
            solvedBy: word.solvedBy,
        }
    },
    transformForClient: (
        state: SessionState,
        requestingDeviceId: string,
    ): WdaClientSessionState => {
        const role = (Object.entries(state.players) as [PlayerRole, Nullable<Player>][]).find(
            ([_, player]) => player && player.deviceId === requestingDeviceId,
        )?.[0]

        return {
            id: state.id,
            status: state.status,
            level: state.level
                ? {
                      ...state.level,
                      targetWords: state.level.targetWords.map(
                          BroadcastService.toPlayableLevelWord,
                      ),
                      extraWords: state.level.extraWords.map(BroadcastService.toPlayableLevelWord),
                  }
                : undefined,
            players: {
                player1: BroadcastService.toPublicPlayer(state.players.player1),
                player2: BroadcastService.toPublicPlayer(state.players.player2),
            },
            currentMatch: state.currentMatch,
            previousMatches: state.previousMatches,
            role,
        }
    },
}
