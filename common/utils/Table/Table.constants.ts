import type { TablePagingState, TableSortingState } from './Table.types'

export const TableConstants = {
    /** First page, 10 rows — applied when no pagination is configured. */
    pagingDefaults: { pageNumber: 1, pageSize: 10 } satisfies TablePagingState,
    /** Selectable page sizes for the pagination dropdown. */
    pageSizeOptions: [5, 10, 25, 50, 100] satisfies number[],
    /** No column, ascending — applied when no sorting is configured. */
    sortingDefaults: { column: '', direction: 'asc' } satisfies TableSortingState,
    /** Rows the skeleton draws when no page size is known yet. */
    skeletonRows: 5,
}
