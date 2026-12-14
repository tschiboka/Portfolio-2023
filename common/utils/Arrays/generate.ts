/** Build a `count`-length array by calling `build` once per index, 0-based.
 * @example
 * generate(3, (i) => i + 1) // [1, 2, 3]
 */
export const generate = <T>(count: number, build: (index: number) => T): T[] =>
    Array.from({ length: count }, (_, index) => build(index))
