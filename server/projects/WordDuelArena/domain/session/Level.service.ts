import { produce } from 'immer'
import { Arrays, isDefined, isTruthy } from '@common-utils'
import { MatchService } from './Match.service'
import { LevelRepository } from '../../infrastructure/persistence/db'
import { GameConstants } from '../../config/constants'
import { WordRepository } from '../../infrastructure/resources'
import type { SessionState, Level, LevelWord } from '../../WordDuelArena.types'
import type { DbLevelRecord } from '../../model'

export const LevelService = {
    initialise: async (state: SessionState): Promise<SessionState> => {
        const hasTwoPlayers = isTruthy(state.players.player1) && isTruthy(state.players.player2)
        const hasLevelAssigned = isDefined(state.level)
        const shouldInitialiseLevel = hasTwoPlayers && !hasLevelAssigned

        if (!shouldInitialiseLevel) return state

        const levelFromDb = await LevelRepository.findForSession()
        if (!levelFromDb) return state
        const level = LevelService.transformFromDb(levelFromDb)

        return produce(state, (draft: SessionState) => {
            draft.level = level
            draft.currentMatch = MatchService.getInitialState()
        })
    },
    transformWord: (word: string): LevelWord => ({
        status: GameConstants.levelWordStatuses.UNSOLVED,
        mask: '*'.repeat(word.length),
        word: word,
        hintIndices: [],
        solvedBy: null,
    }),
    getAnagrams: (letters: string): string[] => {
        const results = new Set<string>()

        const walk = (current: string, remaining: string) => {
            if (current.length >= GameConstants.minAnagramLength)
                results.add(current.split('').sort().join(''))

            Array.from(remaining).forEach((letter, index) =>
                walk(current + letter, remaining.slice(index + 1)),
            )
        }

        walk('', letters.split('').join(''))
        return Array.from(results).map((anagram) => anagram.toUpperCase())
    },
    getExtraWords: (levelName: string, targetWords: string[]): string[] => {
        const resources = WordRepository.Get()
        if (!resources) return []
        const { anagramMap } = resources
        if (!anagramMap) return []

        const anagrams = LevelService.getAnagrams(levelName)
        const allPossibleWords = anagrams.flatMap((a: string) => anagramMap[a] ?? [])
        const uniqueWords = Arrays.getUnique(allPossibleWords)

        const targetWordSet = new Set(targetWords)
        return uniqueWords.filter((word: string) => !targetWordSet.has(word))
    },
    transformFromDb: (level: DbLevelRecord): Level => ({
        id: level._id.toString(),
        name: level.name,
        difficulty: level.difficulty,
        targetWords: level.targetWords.map(LevelService.transformWord),
        extraWords: LevelService.getExtraWords(level.name, level.targetWords).map(
            LevelService.transformWord,
        ),
    }),
}
