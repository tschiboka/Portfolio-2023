import { generate } from './generate'
import { isPositiveInteger } from '../Predicate'

/** Splits an array into consecutive `size`-length sub-arrays; the final chunk may be shorter.
 * Guarded to a positive-integer `size` — invalid sizes throw rather than behaving incidentally.
 * @example
 * chunk([1, 2, 3, 4, 5], 2) // [[1, 2], [3, 4], [5]]
 * chunk([], 3)              // []
 * @throws {RangeError} when `size` is not a positive integer (0, negative, fractional, NaN, or infinite).
 */
export const chunk = <T>(items: readonly T[], size: number): T[][] => {
    const rawSize = size
    if (!isPositiveInteger(size))
        throw new RangeError(`chunk: size must be a positive integer, got ${rawSize}`)

    return generate(Math.ceil(items.length / size), (i) => items.slice(i * size, i * size + size))
}
