import { isDefined, isObject } from '@common-utils'
import { StackSelectors } from '../Stack'
import type { CSSProperties } from 'react'
import type { GridProps, ResponsiveColumns } from './Grid.types'
import './Grid.styles.css'

/**
 * The grid a screen lays its blocks out on, with a column count per breakpoint where one is given.
 *
 * @param props - the columns, the gap, and what it holds.
 * @example
 * <Grid columns={{ base: 1, md: 3 }} gap={16}>...</Grid>
 */
export const Grid = ({
    children,
    ariaLabel,
    className,
    style,
    as: Component = 'div',
    columns,
    gap,
    rowGap,
    columnGap,
    align,
    justify,
    onClick,
    onMouseEnter,
    onMouseLeave,
    onKeyDown,
    onFocus,
    onBlur,
}: GridProps) => {
    const isResponsive = (value: GridProps['columns']): value is ResponsiveColumns =>
        isObject(value) && 'base' in value

    const buildResponsiveClasses = (value: ResponsiveColumns): string =>
        Object.entries(value)
            .map(([bp, cols]) => (bp === 'base' ? `grid-cols-${cols}` : `grid-cols-${bp}-${cols}`))
            .join(' ')

    const responsive = isDefined(columns) && isResponsive(columns)
    const cls = ['grid', responsive ? buildResponsiveClasses(columns) : '', className ?? '']
        .filter(Boolean)
        .join(' ')

    const inlineStyle: CSSProperties = {
        display: 'grid',
        gridTemplateColumns:
            isDefined(columns) && !responsive ? `repeat(${columns}, 1fr)` : undefined,
        alignItems: StackSelectors.selectAlign(align),
        justifyItems: StackSelectors.selectJustify(justify),
        ...style,
    }
    if (isDefined(gap)) inlineStyle.gap = `${gap}px`
    if (isDefined(rowGap)) inlineStyle.rowGap = `${rowGap}px`
    if (isDefined(columnGap)) inlineStyle.columnGap = `${columnGap}px`

    return (
        <Component
            aria-label={ariaLabel}
            className={cls}
            style={inlineStyle}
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
}
