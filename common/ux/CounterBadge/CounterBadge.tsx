import { Numbers } from '@common-utils'
import type { CounterBadgeProps } from './CounterBadge.types'
import './CounterBadge.css'

/**
 * The count a control carries, drawn only while there is one.
 *
 * @param props - what the element is given.
 * @example
 * <CounterBadge count={3} />
 */
export const CounterBadge = ({ count, ariaLabel, className, style }: CounterBadgeProps) => {
    if (count <= 0) return null

    return (
        <span
            className={`CounterBadge${className ? ` ${className}` : ''}`}
            style={style}
            aria-label={ariaLabel ?? `${count}`}
        >
            {Numbers.Counter.format(count)}
        </span>
    )
}
