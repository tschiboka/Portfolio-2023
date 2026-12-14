import { Transformer, isKeyOf } from '@common-utils'
import type { ActivityFeedSortBy, GetActivityFeedQuery } from '@common-types'
import type { BreakdownParamsInput } from './BreakdownTable.types'

/** The columns the feed can sort by. Exhaustive: a new API key fails to compile until it is added. */
const SORTABLE: Record<ActivityFeedSortBy, true> = { datetime: true, path: true, type: true }

/**
 * The column as the API names it, and nothing when the table sorts by something else.
 *
 * @param column - the column the header names.
 * @returns that name, where the API knows it.
 */
const toSortBy = (column: string) => (isKeyOf(column, SORTABLE) ? column : undefined)

/**
 * The filters, the sort and the page turned into the query the feed is asked for.
 *
 * @param state - the table's own params.
 * @returns the query it sends.
 */
const Get = (state: BreakdownParamsInput): GetActivityFeedQuery => ({
    path: state.filters.path,
    type: state.filters.type,
    dateFrom: state.filters.dateFrom,
    dateTo: state.filters.dateTo,
    sortBy: toSortBy(state.sorting.column),
    asc: state.sorting.direction === 'asc' ? 'true' : undefined,
    pageNumber: String(state.pagination.pageNumber),
    pageSize: String(state.pagination.pageSize),
})

export const BreakdownTableTransformers = Transformer.Client<
    BreakdownParamsInput,
    GetActivityFeedQuery
>({
    Get,
})
