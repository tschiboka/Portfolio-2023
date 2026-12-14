/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { isEmpty, Query } from '@common-utils'
import { LoadingIndicator } from '@common-ux'
import { Level, LevelWord, WordUtils, FrequencyType } from '@projects/WordDuelArena/common'
import { LevelCreatorSchema } from '../LevelCreator.schema'
import { WordOptionList } from '../components/WordOptionList'
import { LevelPreview } from '../components/LevelPreview'
import { LevelCreatorQueries } from '../LevelCreator.queries'
import { LevelCreatorConstants } from '../LevelCreator.constants'
import type { Nullable } from '@common-utils'

type LevelCreatorModalProps = {
    levelName: string
    setModalOpen: (open: boolean) => void
}

/**
 * The editor for one level: how it will look, the words it can be built from, and the save that posts it.
 *
 * @param props - the level being edited, and the setter that closes it.
 * @example
 * <LevelCreatorModal levelName={levelName} setModalOpen={setModalOpen} />
 */
export const LevelCreatorModal = ({ levelName, setModalOpen }: LevelCreatorModalProps) => {
    const queryClient = useQueryClient()

    const { data: levelData, ...levelDataResponse } = LevelCreatorQueries.useGet(levelName)
    const { data: anagramMap, ...anagramMapResponse } = LevelCreatorQueries.AnagramMap.useGet()
    const { data: wordFrequencies, ...wordFrequenciesResponse } =
        LevelCreatorQueries.Frequencies.useGet()
    const { mutate: postLevel, ...postLevelResponse } = LevelCreatorQueries.usePost({
        onSuccess: () => {
            setModalOpen(false)
            void queryClient.invalidateQueries({ queryKey: Query.QueryKey.LevelNames.build() })
            void queryClient.invalidateQueries({
                queryKey: Query.QueryKey.Level.byId(levelName).build(),
            })
        },
    })

    const { isLoading, isPending, error } = Query.mergeApiStatuses([
        levelDataResponse,
        anagramMapResponse,
        wordFrequenciesResponse,
        postLevelResponse,
    ])

    const [optionsOpen, setOptionsOpen] = useState(false)
    const [selectedWords, setSelectedWords] = useState<LevelWord[]>([])
    const [frequencies, setFrequencies] = useState<FrequencyType>()
    const [possibleWords, setPossibleWords] = useState<LevelWord[]>([])
    const [validationError, setValidationError] = useState<string>('')

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- seeds local editing state from the loaded query data
        if (wordFrequencies && !frequencies) setFrequencies(wordFrequencies)

        if (frequencies && isEmpty(possibleWords) && anagramMap) {
            const newWordSet = WordUtils.transformAnagramMap(levelName, anagramMap).map((word) => ({
                word,
                frequency: frequencies[word.toUpperCase()] || 0,
            }))
            setPossibleWords(newWordSet)
        }
        if (levelData && frequencies && levelData.targetWords) {
            const selectedWordSet = levelData.targetWords.map((word) => ({
                word,
                frequency: frequencies[word.toUpperCase()] || 0,
            }))
            setSelectedWords(selectedWordSet)
        }
    }, [frequencies, possibleWords, levelData, anagramMap, wordFrequencies, levelName])

    useEffect(() => {
        if (error) {
            const errorMessage = error.response?.data?.message
            const errorText = errorMessage || 'An error occurred'
            // eslint-disable-next-line react-hooks/set-state-in-effect -- surfaces the mutation error for the form to show
            setValidationError(errorText)
        }
    }, [error])

    const getAverageFrequency = () => {
        if (isEmpty(selectedWords)) return 0
        const total = selectedWords.reduce((sum, word) => sum + word.frequency, 0)
        return total / selectedWords.length
    }

    const getAverageDifficulty = () => {
        const avgFreq = getAverageFrequency() // 0–100%
        const rawDifficulty = (100 - avgFreq) / LevelCreatorConstants.difficultyScale // e.g., 77 / 10 = 7.7
        return Math.round(
            Math.max(1, Math.min(LevelCreatorConstants.difficultyScale, rawDifficulty)),
        )
    }

    const onSave = async () => {
        const validation: Nullable<string> = await LevelCreatorSchema.schema
            .validate({ selectedWords })
            .then(() => null)
            .catch((error: Error) => error.message)

        if (validation) return setValidationError(validation)

        setValidationError('')
        const level: Level = {
            name: levelName,
            targetWords: selectedWords.map((word) => word.word),
            difficulty: getAverageDifficulty(),
        }
        postLevel(level)
    }

    return (
        <div className="level-creator-modal">
            <h1>
                Level: {levelName} [{getAverageFrequency().toFixed(0)}%|
                {getAverageDifficulty()}]
            </h1>
            <LevelPreview selectedWords={selectedWords} />
            <div className="wheel-container">
                {validationError && <p className="error-message">{validationError}</p>}
                <LoadingIndicator show={isPending || isLoading} />
                {!isPending && !validationError && <div className="wheel"></div>}
            </div>
            <footer>
                <button onClick={() => setOptionsOpen(!optionsOpen)}>
                    {optionsOpen ? 'Hide' : 'Select'}
                </button>
                <button disabled={optionsOpen} onClick={onSave}>
                    Save
                </button>
                <button onClick={() => setModalOpen(false)} disabled={optionsOpen}>
                    Close
                </button>
            </footer>
            {optionsOpen && (
                <WordOptionList
                    possibleWords={possibleWords}
                    selectedWords={selectedWords}
                    setSelectedWords={setSelectedWords}
                />
            )}
        </div>
    )
}
