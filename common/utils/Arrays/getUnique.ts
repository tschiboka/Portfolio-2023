/** Returns a new array with duplicate elements removed, preserving first-seen order.
 * @example
 * getUnique(['a', 'b', 'a'])  // ['a', 'b']
 * getUnique([1, 1, 2, 3, 3]) // [1, 2, 3]
 */
export const getUnique = <T>(array: readonly T[]): T[] => Array.from(new Set(array))
