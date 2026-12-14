/**
 * The same array in random order, drawn by a Fisher-Yates shuffle so every order is equally likely.
 *
 * @template T - the element the array holds.
 * @param array - the array to copy and shuffle.
 * @returns a shuffled copy, with the input left as it was.
 * @example
 * shuffleArray([1, 2, 3]) // [3, 1, 2]
 */
export const shuffleArray = <T>(array: T[]): T[] => {
    const shuffled = [...array]

    // eslint-disable-next-line standards/no-loop-statement -- Fisher-Yates swaps an index pair as its window shrinks
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }

    return shuffled
}
