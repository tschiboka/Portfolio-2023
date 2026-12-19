import { MovePayload } from '@api/projects'
import { Arrays, isDefined, isEmpty } from '@common-utils'
import { SessionState } from '../../WordDuelArena.types'
import { GameConstants } from '../../config/constants'
import type { Optional } from '@common-utils'

export const HintService = {
    GetIsHintDue: (draft: SessionState, payload: MovePayload) => {
        if (!draft.currentMatch) return false

        const lastCorrectIndex = draft.currentMatch.moves.findLastIndex(
            (move) => move.isTarget || move.isExtra,
        )

        const previouslyFailedWords = new Set(
            draft.currentMatch.moves
                .slice(0, lastCorrectIndex + 1)
                .filter((move) => !move.isTarget && !move.isExtra)
                .map((move) => move.word),
        )
        const movesSinceLastHit = draft.currentMatch.moves.slice(lastCorrectIndex + 1)
        const uniqueNewFailedWords = new Set(
            movesSinceLastHit
                .filter((move) => !previouslyFailedWords.has(move.word))
                .map((move) => move.word),
        )
        // Include the current attempt, which has not been pushed yet.
        if (!previouslyFailedWords.has(payload.attempt)) uniqueNewFailedWords.add(payload.attempt)

        const failedAttemptsSinceLastHint = uniqueNewFailedWords.size

        return (
            failedAttemptsSinceLastHint > 0 &&
            failedAttemptsSinceLastHint % GameConstants.hintsAfterFailedAttempts === 0
        )
    },
    GetRandomUnsolvedWordIndex: (draft: SessionState): Optional<number> => {
        if (!draft.level) return undefined
        const unsolvedIndices = draft.level.targetWords
            .map((word, index) => (word.status === 'UNSOLVED' ? index : null))
            .filter(isDefined)
        if (isEmpty(unsolvedIndices)) return undefined

        return Arrays.getRandom(unsolvedIndices)
    },
}
