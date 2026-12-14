import { isEmpty } from '@common-utils'
import { TableCheckboxSelectors } from './TableCheckbox.selectors'
import type { ReactNode } from 'react'
import type { Dictionary } from '@common-utils'
import type { TableSelection } from '../Table.types'
import './TableCheckbox.styles.css'

type TableCheckboxHeaderProps<TData extends Dictionary<ReactNode>, TContext> = {
    data: TData[]
    selection: TableSelection<TData, TContext>
    context?: TContext
}

/**
 * The checkbox row is selected by, which selects or clears every row at once.
 *
 * @template TData - the type each row holds.
 * @template TContext - what a cell is given besides the row.
 * @param props - the rows it covers, and the selection they share.
 * @example
 * <TableCheckboxHeader data={rows} selection={selection} />
 */
export const TableCheckboxHeader = <TData extends Dictionary<ReactNode>, TContext>({
    data,
    selection,
    context,
}: TableCheckboxHeaderProps<TData, TContext>) => {
    const { mode = 'multiple', selectedRowIds, onChange } = selection
    const ctx = { data, selection, context }

    const selectableIds = TableCheckboxSelectors.getSelectableIds(ctx)
    const allSelected = TableCheckboxSelectors.getAllSelected(ctx)

    if (mode === 'single') return <th className="select-col" scope="col" aria-label="Select" />

    const handleToggleAll = () => {
        if (allSelected) onChange(selectedRowIds.filter((id) => !selectableIds.includes(id)))
        else onChange([...new Set([...selectedRowIds, ...selectableIds])])
    }

    return (
        <th className="select-col" scope="col">
            <input
                type="checkbox"
                className="select-checkbox"
                checked={allSelected}
                aria-label="Select all rows"
                disabled={isEmpty(selectableIds)}
                onChange={handleToggleAll}
            />
        </th>
    )
}
