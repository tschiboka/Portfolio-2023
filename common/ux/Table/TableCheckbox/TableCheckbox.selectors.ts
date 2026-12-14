/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { hasLength, includesAll } from '@common-utils'
import type { ReactNode } from 'react'
import type { Dictionary, ValueOf } from '@common-utils'
import type { SelectionContext } from './TableCheckbox.types'
import type { CellMeta } from '../Table.types'

/**
 * The rows the checkbox column can select.
 *
 * @template TData - the row's shape.
 * @template TContext - what a column's renderer is handed.
 * @param ctx - the rows, and the selection the table holds.
 * @returns those rows the selection accepts.
 */
const getSelectableRows = <TData extends Dictionary<ReactNode>, TContext>({
    data,
    selection,
    context,
}: SelectionContext<TData, TContext>): TData[] => {
    const { isRowSelectable } = selection
    if (!isRowSelectable) return data

    return data.filter((row, index) => {
        const meta: CellMeta<TData, TContext> = {
            cell: Object.values(row)[0] as ValueOf<TData>,
            index,
            row,
            data,
            context,
        }
        return isRowSelectable(meta)
    })
}

/**
 * The ids of the rows that can be selected.
 *
 * @template TData - the row's shape.
 * @template TContext - what a column's renderer is handed.
 * @param ctx - the rows, and the selection the table holds.
 * @returns one id per selectable row.
 */
const getSelectableIds = <TData extends Dictionary<ReactNode>, TContext>(
    ctx: SelectionContext<TData, TContext>,
): string[] => getSelectableRows(ctx).map(ctx.selection.getRowId)

/**
 * Whether every selectable row is selected, which is what the header's box shows.
 *
 * @template TData - the row's shape.
 * @template TContext - what a column's renderer is handed.
 * @param ctx - the rows, and the selection the table holds.
 * @returns whether the header's box reads as checked.
 */
const getAllSelected = <TData extends Dictionary<ReactNode>, TContext>(
    ctx: SelectionContext<TData, TContext>,
): boolean => {
    const ids = getSelectableIds(ctx)
    return hasLength(ids) && includesAll(ids, ctx.selection.selectedRowIds)
}

export const TableCheckboxSelectors = { getSelectableRows, getSelectableIds, getAllSelected }
