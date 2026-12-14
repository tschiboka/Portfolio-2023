/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { ReactNode, useState } from 'react'
import { hasLength } from '@common-utils'
import {
    CellVariant,
    CellMeta,
    TableAction,
    TableColumn,
    TableColumns,
    TableSelection,
} from '../Table.types'
import { TableRow } from '../TableRow'
import { TableUtils } from '../Table.utils'
import type { Dictionary, Optional } from '@common-utils'
import './TableBody.styles.css'

type TableBodyProps<TData extends Dictionary<ReactNode>, TContext> = {
    data: TData[]
    columns: TableColumns<TData, TContext>
    context?: TContext
    rowAriaLabel?: string
    hasBreakpoints: boolean
    hiddenColumns: TableColumn<TData, TContext>[]
    actions?: TableAction<TData, TContext>[]
    emptyState?: ReactNode
    rowVariant?: (meta: CellMeta<TData, TContext>) => Optional<CellVariant>
    selection?: TableSelection<TData, TContext>
}

/**
 * The rows a table draws, or the empty state where it holds none.
 *
 * @template TData - the type each row holds.
 * @template TContext - what a cell is given besides the row.
 * @param props - the data, the columns, and how each row behaves.
 * @example
 * <TableBody data={rows} columns={columns} hasBreakpoints={false} hiddenColumns={[]} />
 */
export const TableBody = <TData extends Dictionary<ReactNode>, TContext>({
    data,
    columns,
    context,
    rowAriaLabel,
    hasBreakpoints,
    hiddenColumns,
    actions,
    emptyState,
    rowVariant,
    selection,
}: TableBodyProps<TData, TContext>) => {
    const [expandedRows, setExpandedRows] = useState<number[]>([])

    const toggleRow = (index: number) =>
        setExpandedRows((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
        )

    const hasActions = hasLength(actions)
    const totalCols = TableUtils.getTotalCols(
        columns.length,
        hasBreakpoints,
        hasActions,
        !!selection,
    )

    const rows = data.map((row, index) => {
        const meta = {
            cell: row[columns[0].accessor],
            index,
            row,
            data,
            context,
        }
        const isActionDisabled = columns.some((col) => col.isActionDisabled?.(meta))

        return (
            <TableRow
                key={`table-row-${index}`}
                row={row}
                index={index}
                data={data}
                columns={columns}
                context={context}
                rowAriaLabel={rowAriaLabel}
                hasBreakpoints={hasBreakpoints}
                hiddenColumns={hiddenColumns}
                isExpanded={expandedRows.includes(index)}
                onToggle={() => toggleRow(index)}
                totalCols={totalCols}
                actions={actions}
                meta={meta}
                isActionDisabled={isActionDisabled}
                rowVariant={rowVariant}
                selection={selection}
            />
        )
    })

    return (
        <tbody>
            {hasLength(rows) ? (
                rows
            ) : (
                <tr>
                    <td colSpan={totalCols} role="status">
                        {emptyState ?? 'No data'}
                    </td>
                </tr>
            )}
        </tbody>
    )
}
