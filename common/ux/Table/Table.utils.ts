/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { isValidElement } from 'react'
import { isArray, isNumber, isString } from '@common-utils'
import type { ReactNode } from 'react'
import type { Dictionary } from '@common-utils'
import type { RenderCellArgs } from './Table.types'

/**
 * Whether a cell's value is something React can draw without a column renderer.
 *
 * @param value - the cell's value.
 * @returns whether React can draw it as it stands.
 */
const isRenderable = (value: unknown): value is ReactNode =>
    isValidElement(value) ||
    isString(value) ||
    isNumber(value) ||
    (isArray(value) && value.every((item) => isRenderable(item)))

/**
 * What one cell shows: the column's own renderer where it has one, its value otherwise.
 *
 * @template TData - the row's shape.
 * @template TContext - what the column's renderer is handed beside the cell.
 * @param props - the column, its row, the row's index, the whole data and the context.
 * @returns the content the cell renders.
 */
const getCellContent = <TData extends Dictionary, TContext>({
    col,
    row,
    index,
    data,
    context,
}: RenderCellArgs<TData, TContext>): ReactNode => {
    const value = row[col.accessor]

    if (col.cell) return col.cell(value, { cell: value, context, row, index, data })

    return isRenderable(value) && value !== '' ? value : (col.defaultValue ?? '-')
}

/**
 * The columns the grid must lay out, once the extra ones are counted.
 *
 * @param colCount - the columns the caller declared.
 * @param hasBreakpoints - whether a responsive column is added.
 * @param hasActions - whether the actions column is added.
 * @param hasSelection - whether the checkbox column is added.
 * @returns the total the grid spans.
 */
const getTotalCols = (
    colCount: number,
    hasBreakpoints: boolean,
    hasActions: boolean,
    hasSelection: boolean,
): number => colCount + (hasBreakpoints ? 1 : 0) + (hasActions ? 1 : 0) + (hasSelection ? 1 : 0)

export const TableUtils = { getCellContent, getTotalCols }
