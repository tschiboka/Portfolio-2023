import { StackSelectors } from '../Stack.selectors'
import type { StackDirection, StackProps } from '../Stack.types'

/**
 * The flex container every stack is drawn from, a row or a column.
 *
 * @param props - what it holds, the direction, and how the children align and space.
 * @example
 * <StackBase direction="column" gap={8}>...</StackBase>
 */
export const StackBase = ({
    children,
    ariaLabel,
    className,
    style,
    as: Component = 'div',
    align,
    justify,
    gap,
    wrap,
    direction,
    onClick,
    onMouseEnter,
    onMouseLeave,
    onKeyDown,
    onFocus,
    onBlur,
}: StackProps & { direction: StackDirection }) => (
    <Component
        aria-label={ariaLabel}
        className={className}
        style={{
            display: 'flex',
            flexDirection: direction,
            alignItems: StackSelectors.selectAlign(align),
            justifyContent: StackSelectors.selectJustify(justify),
            gap: gap ? `${gap}px` : undefined,
            flexWrap: wrap ? 'wrap' : undefined,
            ...style,
        }}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onBlur={onBlur}
    >
        {children}
    </Component>
)
