import type { PillColor, PillVariant } from './Pill.types'
import type { AccessibleProps, InteractiveProps } from '../index.types'
import './Pill.styles.css'

type PillProps = AccessibleProps &
    InteractiveProps & {
        label: string
        color?: PillColor
        variant?: PillVariant
    }

/**
 * A short label marking a row, a status or a category.
 *
 * @param props - what the element is given.
 * @example
 * <Pill label="Draft" color="warning" />
 */
export const Pill = ({
    label,
    color = 'accent',
    variant = 'outlined',
    ariaLabel,
    className,
    style,
    onClick,
    onMouseEnter,
    onMouseLeave,
    onKeyDown,
    onFocus,
    onBlur,
}: PillProps) => {
    const classes = ['Pill', `Pill--${color}`, `Pill--${variant}`, className]
        .filter(Boolean)
        .join(' ')

    return (
        <span
            aria-label={ariaLabel}
            className={classes}
            style={style}
            onClick={onClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onKeyDown={onKeyDown}
            onFocus={onFocus}
            onBlur={onBlur}
        >
            {label}
        </span>
    )
}
