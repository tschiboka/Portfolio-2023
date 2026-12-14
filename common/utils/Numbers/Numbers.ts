import { Counter } from './Counter'
import { truncateTo } from './truncateTo'
import { toNumber } from './optional/toNumber'
import { toString } from './optional/toString'

/**
 * The numeric helpers: formatting a count, truncating a figure, and reading a value as a number.
 *
 * @example
 * Numbers.Counter.format(1500) // '1,500'
 */
export const Numbers = {
    Counter,
    truncateTo,
    Optional: {
        toNumber,
        toString,
    },
}
