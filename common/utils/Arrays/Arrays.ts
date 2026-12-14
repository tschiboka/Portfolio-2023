import { chunk } from './chunk'
import { generate } from './generate'
import { getRandom } from './getRandom'
import { getUnique } from './getUnique'
import { shuffleArray } from './shuffleArray'

/**
 * The array helpers, in one place: shuffling, generating, picking, deduplicating and chunking.
 *
 * @example
 * Arrays.chunk([1, 2, 3, 4, 5], 2) // [[1, 2], [3, 4], [5]]
 */
export const Arrays = {
    shuffleArray,
    generate,
    getRandom,
    getUnique,
    chunk,
}
