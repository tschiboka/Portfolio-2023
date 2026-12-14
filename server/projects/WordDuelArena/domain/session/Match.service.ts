import { nanoid } from 'nanoid'
import { GameConstants } from '../../config/constants'
import type { Match, MatchPlayerStatus } from '../../WordDuelArena.types'

export const MatchService = {
    getInitialState: (): Match => {
        const defaultPlayer: MatchPlayerStatus = {
            derivedStatus: 'ACTIVE',
            resigned: false,
            paused: false,
            points: 0,
        }

        return {
            id: nanoid(),
            status: GameConstants.matchStatuses.ACTIVE,
            perPlayerStatus: {
                player1: { ...defaultPlayer },
                player2: { ...defaultPlayer },
            },
            moves: [],
            winner: null,
            reason: null,
        }
    },
}
