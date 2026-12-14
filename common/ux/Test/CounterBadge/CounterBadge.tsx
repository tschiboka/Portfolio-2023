import { CounterBadgeAccessor } from './CounterBadge.accessor'
import type { Nullable } from '@common-utils'

/**
 * The badge a story draws, and the count it shows.
 */
export const CounterBadge = (): Nullable<CounterBadgeAccessor> => {
    const element = document.querySelector<HTMLElement>('.CounterBadge')
    if (!element) return null
    return new CounterBadgeAccessor(element, 'CounterBadge()')
}
