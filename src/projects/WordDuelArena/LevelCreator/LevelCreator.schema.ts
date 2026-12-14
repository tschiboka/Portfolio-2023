/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { hasLength, isDefined, ValidationMessage } from '@common-utils'
import { WordConstants } from '@projects/WordDuelArena/common'

/**
 * Where the list is cut in two: the board mirrors a word against the one that sits the same distance
 * away, so a row is checked as that pair rather than as the list.
 */
const WORDS_PER_COLUMN = WordConstants.maxWordsPerLevel / 2

/**
 * What a level must be before it is saved: enough words to fill the board, no more than it holds,
 * and every mirrored pair short enough to share a row.
 */
const schema = yup.object({
    selectedWords: yup
        .array(yup.object({ word: yup.string().required() }).required())
        .min(
            WordConstants.minWordsPerLevel,
            ValidationMessage.Selection(
                'word list',
                WordConstants.minWordsPerLevel,
                'words',
                'at least',
            ),
        )
        .max(
            WordConstants.maxWordsPerLevel,
            ValidationMessage.Selection(
                'word list',
                WordConstants.maxWordsPerLevel,
                'words',
                'at most',
            ),
        )
        .test(
            'row-width',
            ValidationMessage.Bound(
                'combined length of words in a row',
                WordConstants.maxWordsInRowLength,
                'characters',
                'at most',
            ),
            (value) => {
                if (!isDefined(value) || !hasLength(value)) return true

                return value.every((word, i) => {
                    if (i >= WORDS_PER_COLUMN) return true

                    const rightWord = value[i + WORDS_PER_COLUMN]?.word ?? ''
                    const combinedLength = (word?.word ?? '').length + rightWord.length

                    return combinedLength <= WordConstants.maxWordsInRowLength
                })
            },
        )
        .required(ValidationMessage.Required('word list')),
})

export const LevelCreatorSchema = { schema, resolver: yupResolver(schema) }
