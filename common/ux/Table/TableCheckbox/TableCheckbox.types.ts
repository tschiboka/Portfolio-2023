import type { Dictionary } from '@common-utils'
import type { TableSelection } from '../Table.types'

export type SelectionContext<TData extends Dictionary, TContext> = {
    data: TData[]
    selection: TableSelection<TData, TContext>
    context?: TContext
}
