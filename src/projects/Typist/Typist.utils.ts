/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { EditorWord } from './Editor/Character'

/**
 * Splits the text into words, every character numbered by where it sits and marked pending at the cursor.
 *
 * @param text - the text to split.
 * @param cursorPosition - where the next character is expected.
 * @returns the words, each carrying its characters and its offset.
 */
const toWords = (text: string, cursorPosition: number = 0): EditorWord[] =>
    text.split(' ').reduce<{ words: EditorWord[]; offset: number }>(
        (acc, word, index, arr) => {
            const wordWithSpace = index !== arr.length - 1 ? word + ' ' : word
            const chars = wordWithSpace.split('').map((ch, i) => {
                const charIndex = acc.offset + i
                return {
                    char: ch,
                    index: charIndex,
                    status: charIndex === cursorPosition ? ('pending' as const) : undefined,
                }
            })
            acc.words.push({ chars, index: acc.offset })
            acc.offset += wordWithSpace.length
            return acc
        },
        { words: [], offset: 0 },
    ).words

export const TypistUtils = {
    toWords,
}
