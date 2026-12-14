import type { Paging, TableSortState } from '@common-types'

export const TableDefaults = {
    /** First page, 10 rows — applied when no pagination is configured. */
    paging: { pageNumber: 1, pageSize: 10 } satisfies Paging,
    /** No column, ascending — applied when no sorting is configured. */
    sorting: { column: '', direction: 'asc' } satisfies TableSortState,
}
