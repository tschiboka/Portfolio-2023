import type { ReactNode } from 'react'
import type { Dictionary } from '@common-utils'
import type { CellMeta, TableSelection } from '../Table.types'
import './TableCheckbox.styles.css'

type TableCheckboxCellProps<TData extends Dictionary<ReactNode>, TContext> = {
    row: TData
    meta: CellMeta<TData, TContext>
    selection: TableSelection<TData, TContext>
}

/**
 * The checkbox one row is selected by.
 *
 * @template TData - the type each row holds.
 * @template TContext - what a cell is given besides the row.
 * @param props - the row, its meta, and the selection it belongs to.
 * @example
 * <TableCheckboxCell row={row} meta={meta} selection={selection} />
 */
export const TableCheckboxCell = <TData extends Dictionary<ReactNode>, TContext>({
    row,
    meta,
    selection,
}: TableCheckboxCellProps<TData, TContext>) => {
    const { mode = 'multiple', getRowId, selectedRowIds, onChange, isRowSelectable } = selection
    const rowId = getRowId(row)
    const isSelected = selectedRowIds.includes(rowId)
    const isDisabled = isRowSelectable ? !isRowSelectable(meta) : false

    const handleToggle = () => {
        if (mode === 'single') onChange(isSelected ? [] : [rowId])
        else
            onChange(
                isSelected
                    ? selectedRowIds.filter((id) => id !== rowId)
                    : [...selectedRowIds, rowId],
            )
    }

    return (
        <td className="select-col">
            <input
                type="checkbox"
                className="select-checkbox"
                checked={isSelected}
                disabled={isDisabled}
                aria-label={`Select row ${meta.index + 1}`}
                onChange={handleToggle}
            />
        </td>
    )
}
