import type { ActivityEventResource, ActivityType, GetActivityFeedRequest } from '@api/app'
import type { TableState } from '@common-ux/Table/Table.hooks.types'
import type { Defined } from '@common-utils'

export type BreakdownRow = ActivityEventResource

export type BreakdownParamsInput = TableState<ActivityFiltersData>

/** The query GET /api/activity/admin is asked with. */
export type GetActivityFeedQuery = Defined<GetActivityFeedRequest['query']>

/** The columns the feed can be sorted by. */
export type ActivityFeedSortBy = Defined<GetActivityFeedQuery['sortBy']>

export type ActivityFiltersData = {
    path?: string
    type?: ActivityType
    dateFrom?: string
    dateTo?: string
}
