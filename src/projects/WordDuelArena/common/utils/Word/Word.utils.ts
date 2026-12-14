/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Arrays } from '@common-utils'
import { WordConstants } from './Word.constants'
import type { AnagramMapType, LevelWord } from '../Types'

/**
 * The sorted letters two anagrams share, which is what a lookup is keyed by.
 *
 * @param word - the word to key.
 * @returns its letters, sorted and uppercased.
 */
const getAnagramKey = (word: string) => word.split('').sort().join('').toUpperCase()

/**
 * Groups the level's words by length, longest list first.
 *
 * @param words - the words of the level.
 * @returns one list per length, each sorted.
 */
const getWordGroups = (words: LevelWord[] = []) =>
    getWordLengthGroups()
        .map((length) => words.filter((word) => word.word.length === length))
        .map((words) => words.sort())

/**
 * The lengths the level draws from, longest first.
 *
 * @returns the lengths to group by.
 */
const getWordLengthGroups = () =>
    Arrays.generate(WordConstants.maxLength - 2, (i) => WordConstants.maxLength - i)

/**
 * Answers every known anagram of the letters given.
 *
 * @param input - the letters to read.
 * @param anagramMap - the dictionary, keyed by anagram.
 * @returns the matching words, each once.
 */
const transformAnagramMap = (input: string, anagramMap: AnagramMapType): string[] => {
    const anagrams = getPossibleAnagrams(input)
    const dictionary = anagrams.flatMap((a) => anagramMap[a] ?? [])
    return Arrays.getUnique(dictionary)
}

/**
 * Every arrangement of the letters long enough to be a word, uppercased.
 *
 * @param letters - the letters to arrange.
 * @returns the distinct arrangements.
 */
function getPossibleAnagrams(letters: string) {
    const results = new Set<string>()

    function helper(path: string, remaining: string[]) {
        if (path.length >= WordConstants.minLength) results.add(path.split('').sort().join(''))

        remaining.forEach((word, i) => helper(path + word, remaining.slice(i + 1)))
    }

    helper('', letters.split(''))
    return Array.from(results).map((anagram) => anagram.toUpperCase())
}

export const WordUtils = {
    getAnagramKey,
    getWordGroups,
    getWordLengthGroups,
    transformAnagramMap,
}
