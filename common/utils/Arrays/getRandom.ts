import { isEmpty } from '../Predicate'
import type { Optional } from '../Generics'

/** Returns a random element from an array, or `undefined` when empty.
 * @example
 * getRandom(['a', 'b', 'c']) // 'a' | 'b' | 'c' — uniformly chosen
 * getRandom([])              // undefined
 */
export const getRandom = <T>(array: readonly T[]): Optional<T> => {
    if (isEmpty(array)) return undefined
    return array[Math.floor(Math.random() * array.length)]
}
