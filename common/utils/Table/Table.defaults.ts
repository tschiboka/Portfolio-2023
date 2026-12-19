import type { TablePagingState, TableSortingState } from './Table.types'

export const TableDefaults = {
    /** First page, 10 rows — applied when no pagination is configured. */
    paging: { pageNumber: 1, pageSize: 10 } satisfies TablePagingState,
    /** No column, ascending — applied when no sorting is configured. */
    sorting: { column: '', direction: 'asc' } satisfies TableSortingState,
}
