/** Sort direction for a table column. */
export type SortDirection = 'asc' | 'desc'

/** A table's sort state — which column is sorted and in which direction. */
export type TableSortingState = {
    column: string
    direction: SortDirection
}

/** A table's pagination state — the current page and the rows per page. */
export type TablePagingState = {
    pageNumber: number
    pageSize: number
}
