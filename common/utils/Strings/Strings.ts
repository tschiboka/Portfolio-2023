import { toUndefined } from './optional/toUndefined.js'
import { trim } from './optional/trim.js' // `.js` is required: this file is compiled into the Node ESM rules build.
import { isString, isEmpty } from '../Predicate/index.js'
import type { Nullish } from '../Generics/index.js'

/** Case-insensitive equality: `true` when both strings are equal after lowercasing.
 * @example
 * equalIgnoreCase('Hello', 'hello') // true
 * equalIgnoreCase('Hello', 'world') // false
 */
const equalIgnoreCase = (a: string, b: string): boolean => a.toLowerCase() === b.toLowerCase()

/** Case-insensitive substring check: `true` when `text` contains `search` after lowercasing.
 * @example
 * includesIgnoreCase('Hello World', 'WORLD') // true
 * includesIgnoreCase('Hello World', 'planet') // false
 */
const includesIgnoreCase = (text: string, search: string): boolean =>
    text.toLowerCase().includes(search.toLowerCase())

/** Uppercases the first character, leaving the rest unchanged.
 * A nullish input is treated as an empty string (returns `''`).
 * @example
 * capitalise('exercise') // 'Exercise'
 * capitalise('') // ''
 * capitalise('x') // 'X'
 * capitalise(null) // ''
 * capitalise(undefined) // ''
 */
const capitalise = (text: Nullish<string>): string => {
    if (!isString(text) || isEmpty(text)) return ''
    return text[0].toUpperCase() + text.slice(1)
}

/**
 * Text read and written: the comparisons that ignore case, and the words the app shows.
 *
 * @example
 * Strings.equalIgnoreCase('Hello', 'hello') // true
 */
export const Strings = {
    Optional: {
        trim,
        toUndefined,
    },
    equalIgnoreCase,
    includesIgnoreCase,
    capitalise,
}
