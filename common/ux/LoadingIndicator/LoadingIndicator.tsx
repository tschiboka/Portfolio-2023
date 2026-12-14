import type { AccessibleProps } from '../index.types'
import './LoadingIndicator.styles.css'

type LoadingIndicatorProps = AccessibleProps & {
    show: boolean
    color?: string
}

/**
 * The wait a region shows while its content arrives.
 *
 * @param props - what the element is given.
 * @example
 * <LoadingIndicator show={isLoading} />
 */
export const LoadingIndicator = ({
    show,
    color,
    ariaLabel = 'Loading',
    className,
    style,
}: LoadingIndicatorProps) => {
    if (!show) return null

    const classes = ['LoadingIndicator', className].filter(Boolean).join(' ')

    return (
        <div
            role="progressbar"
            aria-label={ariaLabel}
            className={classes}
            style={{ color, ...style }}
        >
            <div></div>
            <div></div>
            <div></div>
        </div>
    )
}
