import { SplitSelectors } from './Split.selectors'
import type { SplitProps } from './Split.types'

/**
 * Two things side by side, in a ratio the caller sets.
 *
 * @param props - what sits left and right, and the ratio between them.
 * @example
 * <Split left={<Filters />} right={<Results />} ratio="1fr 3fr" />
 */
export const Split = ({
    ariaLabel,
    className,
    style,
    as: Component = 'div',
    left,
    right,
    gap,
    ratio,
    onClick,
    onMouseEnter,
    onMouseLeave,
    onKeyDown,
    onFocus,
    onBlur,
}: SplitProps) => (
    <Component
        aria-label={ariaLabel}
        className={className}
        style={{
            display: 'grid',
            gridTemplateColumns: SplitSelectors.selectRatio(ratio),
            gap: gap ? `${gap}px` : undefined,
            ...style,
        }}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onBlur={onBlur}
    >
        {left}
        {right}
    </Component>
)
