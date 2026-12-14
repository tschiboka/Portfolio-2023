import { StackSelectors } from '../Stack'
import type { InlineProps } from './Inline.types'

/**
 * A row that never wraps, for labels and controls that belong on one line.
 *
 * @param props - what it holds, and how the children align and space.
 * @example
 * <Inline gap={8}><Pill label="Draft" /><Pill label="Live" /></Inline>
 */
export const Inline = ({
    children,
    ariaLabel,
    className,
    style,
    as: Component = 'div',
    align,
    justify,
    gap,
    wrap,
    onClick,
    onMouseEnter,
    onMouseLeave,
    onKeyDown,
    onFocus,
    onBlur,
}: InlineProps) => (
    <Component
        aria-label={ariaLabel}
        className={className}
        style={{
            display: 'flex',
            flexDirection: 'row',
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
