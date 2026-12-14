/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { isDefined } from '@common-utils'
import type { ReactNode } from 'react'
import type { Dictionary } from '@common-utils'
import type { RenderCellArgs } from './Table.types'

/**
 * What one cell shows: the column's own renderer where it has one, its value otherwise.
 *
 * @template TData - the row's shape.
 * @template TContext - what the column's renderer is handed beside the cell.
 * @param props - the column, its row, the row's index, the whole data and the context.
 * @returns the content the cell renders.
 */
const getCellContent = <TData extends Dictionary<ReactNode>, TContext>({
    col,
    row,
    index,
    data,
    context,
}: RenderCellArgs<TData, TContext>): ReactNode => {
    const value = row[col.accessor]

    if (col.cell) return col.cell(value, { cell: value, context, row, index, data })

    return isDefined(value) && value !== '' ? value : (col.defaultValue ?? '-')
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
