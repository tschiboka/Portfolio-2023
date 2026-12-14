import { render } from '@testing-library/react'
import { TableAccessor } from './Table.accessor'
import { Accessor } from '../Accessor'
import { Table as TableComponent } from '../../Table'
import type { ReactNode } from 'react'
import type { Dictionary } from '@common-utils'
import type { TableProps } from '../../Table'

/**
 * The table a story draws, and the rows it holds.
 *
 * @param label - the table's aria label.
 */
export const Table = Object.assign(
    (label: string | RegExp): TableAccessor => {
        const element = Accessor.screen.getByRole('region', { name: label })
        return new TableAccessor(element, `Table('${label}')`)
    },
    {
        Set: {
            mock: <TData extends Dictionary<ReactNode>, TContext = unknown>(
                props: Partial<TableProps<TData, TContext>> & Dictionary,
            ) =>
                render(
                    <TableComponent<TData, TContext> {...(props as TableProps<TData, TContext>)} />,
                ),
        },
    },
)
