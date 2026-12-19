import { Server, Arrays, Strings, isTruthy, isNonEmpty } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { TypistConstants } from './Typist.constants'
import { WordRepository } from '../WordDuelArena'
import type { Keystroke, PostTypistRoundRequest, PostTypistRoundResponse } from '@api/projects'

export const TypistRouter = Router().post<PostTypistRoundRequest, PostTypistRoundResponse>(
    '/round',
    [],
    async (req, res) => {
        const { keystrokes } = req.body // fully typed now
        const { scoring } = TypistConstants
        const { charsPerWord, msPerMinute, oneDecimal, percentWithOneDecimal, scoreScale } = scoring

        // TODO: [TYP-0005] Extract the whole logic into designated service functions and clean up the route handler to just call those functions and return the response Calculate the error combination if practice mode is set to error
        let errorCombinations: string[] = []
        if (TypistConstants.userSettings.practiceMode === 'error') {
            const seenErrorAtIndex = new Set<number>()
            errorCombinations = keystrokes
                .map((keystroke: Keystroke) => {
                    if (!keystroke.correct && !seenErrorAtIndex.has(keystroke.charIndex)) {
                        seenErrorAtIndex.add(keystroke.charIndex)
                        // Look up the expected char at the previous text position,
                        // not the previous keystroke in the array (which may be
                        // another failed attempt at the same charIndex).
                        const previousChar =
                            keystrokes.find(
                                (k: Keystroke) => k.charIndex === keystroke.charIndex - 1,
                            )?.expected ?? ''

                        // Trim in case previousChar is empty (for errors at the start of the text)
                        return (previousChar + keystroke.expected).trim()
                    }
                })
                .filter(isTruthy)
        }

        const uniqueErrorCombinations = [...new Set(errorCombinations)]

        const { frequency } = await WordRepository.Load()
        const words = Object.keys(frequency)
        const hasTargetFilteringCriteria =
            TypistConstants.userSettings.targetLetter || isNonEmpty(uniqueErrorCombinations)

        // Pre-compute the frequency cutoff value at the difficulty percentile
        const sortedFrequencies = Object.values(frequency).sort((a: number, b: number) => a - b)
        const cutoffIndex = Math.floor(
            (TypistConstants.userSettings.difficulty / 100) * sortedFrequencies.length,
        )
        const cutoffValue = sortedFrequencies[cutoffIndex] ?? 0

        const filteredByDifficulty = words.filter((word: string) => frequency[word] >= cutoffValue)

        // Handle target letter/combination filtering
        const filteredWords = hasTargetFilteringCriteria
            ? filteredByDifficulty.filter((word: string) => {
                  // NOTE: Address them separately in case we want to allow users to set one of them without the other in the future, even though currently they are both tied to practiceMode
                  //   const meetsLetterCriteria = TypistConstants.userSettings.targetLetter
                  //       ? word.includes(TypistConstants.userSettings.targetLetter)
                  //       : true
                  const meetsCombinationCriteria = isNonEmpty(uniqueErrorCombinations)
                      ? uniqueErrorCombinations.some((combination: string) =>
                            Strings.includesIgnoreCase(word, combination),
                        )
                      : true
                  return meetsCombinationCriteria
              })
            : filteredByDifficulty

        // Fall back to difficulty-filtered words if combination filter yields nothing
        const wordPool = isNonEmpty(filteredWords) ? filteredWords : filteredByDifficulty

        // Get random words from the filtered list until we reach the target text length
        let responseWords = Arrays.generate(
            TypistConstants.userSettings.textLength,
            () => Arrays.getRandom(wordPool) ?? '',
        )

        // Capitalisation
        if (!TypistConstants.userSettings.allowCapitalLetters)
            responseWords = responseWords.map((word: string) => word.toLowerCase())

        const calculateSpeed = () => {
            const firstTime = keystrokes[0]?.timestamp
            const lastTime = keystrokes[keystrokes.length - 1]?.timestamp
            if (!firstTime || !lastTime) return { wpm: 0, cpm: 0 }

            const totalMins = (lastTime - firstTime) / msPerMinute
            const totalCharsTyped = keystrokes.filter((k: Keystroke) => k.correct).length

            return {
                wpm:
                    Math.round((totalCharsTyped / charsPerWord / totalMins) * oneDecimal) /
                    oneDecimal,
                cpm: Math.round((totalCharsTyped / totalMins) * oneDecimal) / oneDecimal,
            }
        }

        const calculateAccuracy = () => {
            const totalTyped = keystrokes.length
            const totalErrors = keystrokes.filter((k: Keystroke) => !k.correct).length
            return totalTyped > 0
                ? Math.round(((totalTyped - totalErrors) / totalTyped) * percentWithOneDecimal) /
                      oneDecimal
                : 0
        }

        const calculateScore = () => {
            const accuracy = calculateAccuracy()
            const { wpm } = calculateSpeed()

            const accuracyScore = accuracy / 100 // 0â€“1
            const uniqueChars = new Set(keystrokes.map((k: Keystroke) => k.expected))

            // WARNING: this value must be always in sync with FE
            // 26 lowercase + 26 uppercase + 10 digits + 12 punctuation (.!?,;:-'"@&()) + space
            const MAX_EXPECTED_UNIQUE = 75
            const varietyScore = Math.min(uniqueChars.size / MAX_EXPECTED_UNIQUE, 1)

            // Factor 3: Derived from settings: words (avg word length + 1 for space separator)
            const MAX_TEXT_LENGTH = 100 * charsPerWord
            const textLength = keystrokes.filter((k: Keystroke) => k.correct).length
            const lengthScore = Math.min(textLength / MAX_TEXT_LENGTH, 1)

            // Factor 4: Speed in WPM (weight 0.15)
            const MAX_WPM = 150 // WPM ceiling for score normalisation (professional typist benchmark)
            const speedScore = Math.min(wpm / MAX_WPM, 1)

            const WEIGHT = {
                Accuracy: 0.35,
                Variety: 0.2,
                Length: 0.15,
                Speed: 0.3,
            }

            const weighted =
                WEIGHT.Accuracy * accuracyScore +
                WEIGHT.Variety * varietyScore +
                WEIGHT.Length * lengthScore +
                WEIGHT.Speed * speedScore

            return Math.round(weighted * scoreScale)
        }

        return Server.ApiResponder.ok(res, {
            text: responseWords.join(' '),
            stats: {
                practiceMode: TypistConstants.userSettings.practiceMode,
                errorCombinations: uniqueErrorCombinations,
                speed: calculateSpeed(),
                accuracy: calculateAccuracy(),
                score: calculateScore(),
            },
        })
    },
)
