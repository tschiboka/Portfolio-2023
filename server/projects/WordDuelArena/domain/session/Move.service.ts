import { isDefined } from '@common-utils'
import { PointsService } from './Points.service'
import { HintService } from './Hint.service'
import { GameConstants } from '../../config/constants'
import type { Optional } from '@common-utils'
import type { MovePayload } from '@common-types/projects/wda'
import type { SessionState, PlayerRole, LevelWord } from '../../WordDuelArena.types'

export const MoveService = {
    getSolutionState: (draft: SessionState, deviceId: string, payload: MovePayload): void => {
        if (!draft.players.player1 || !draft.players.player2 || !draft.level || !draft.currentMatch)
            return

        const playerKey: Optional<PlayerRole> =
            draft.players.player1.deviceId === deviceId
                ? 'player1'
                : draft.players.player2.deviceId === deviceId
                  ? 'player2'
                  : undefined

        // TODO: [WDA-0043] - Handle case where deviceId is not associated with any player
        if (!playerKey) {
            console.log('Device not associated with any player.')
            return
        }

        // Find the target word and mark it as solved if found
        let foundTarget = false
        let foundExtra = false
        const targetWords = draft.level.targetWords
        const targetWord = targetWords.find((w: LevelWord) => w.word === payload.attempt)
        if (targetWord && targetWord.status === 'UNSOLVED') {
            targetWord.status = 'SOLVED'
            targetWord.solvedBy = playerKey
            foundTarget = true

            const player = draft.currentMatch.perPlayerStatus[playerKey]
            player.points += PointsService.calculate(payload.attempt, true)
            player.lastWordAttempt = {
                word: payload.attempt,
                isTarget: true,
                isExtra: false,
            }

            // End the match when all target words have been found
            const allTargetsSolved = targetWords.every((w: LevelWord) => w.status === 'SOLVED')
            if (allTargetsSolved) draft.currentMatch.status = GameConstants.matchStatuses.FINISHED
        }

        // Check if the attempt is an extra word
        const extraWords = draft.level.extraWords
        const extraWord = extraWords.find((w: LevelWord) => w.word === payload.attempt)
        if (extraWord && extraWord.status === 'UNSOLVED') {
            extraWord.status = 'SOLVED'
            extraWord.solvedBy = playerKey
            foundExtra = true

            const player = draft.currentMatch.perPlayerStatus[playerKey]
            player.points += PointsService.calculate(payload.attempt, false)
            player.lastWordAttempt = {
                word: payload.attempt,
                isTarget: false,
                isExtra: true,
            }
        }

        // If the word is neither a target nor an extra word, still track the attempt
        if (!foundTarget && !foundExtra) {
            const player = draft.currentMatch.perPlayerStatus[playerKey]
            player.lastWordAttempt = {
                word: payload.attempt,
                isTarget: false,
                isExtra: false,
            }

            const isHintDue = HintService.GetIsHintDue(draft, payload)
            if (isHintDue) {
                const hintIndex = HintService.GetRandomUnsolvedWordIndex(draft)
                if (isDefined(hintIndex)) {
                    const targetWord = draft.level.targetWords[hintIndex]
                    const nextIndex = targetWord.hintIndices.length // 0, 1, 2, ...
                    if (nextIndex < targetWord.word.length) targetWord.hintIndices.push(nextIndex)
                }
            }
        }

        draft.currentMatch.moves.push({
            player: playerKey,
            word: payload.attempt,
            isTarget: foundTarget,
            isExtra: foundExtra,
            timestamp: Date.now(),
        })
    },
}
