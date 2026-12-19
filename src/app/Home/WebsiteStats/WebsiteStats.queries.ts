import { AxiosError } from 'axios'
import { useQuery } from '@tanstack/react-query'
import { Query } from '@common-utils'
import { Session } from '@shared-context'
import type { GetActivityFeedResponse } from '@api/app'
import type { ErrorResponse } from '@common-utils'
import type { GetActivityFeedQuery } from './BreakdownTable'

type UseGetActivityFeedProps = {
    params: GetActivityFeedQuery
}

/**
 * A page of the activity feed, as the table asked for it.
 *
 * @param props - the filters, the sort and the page it asks for.
 * @returns the query that fetches them.
 */
const useGetActivityFeed = ({ params }: UseGetActivityFeedProps) => {
    const token = Session.useContext().session?.token
    const request = Query.FeatureQuery()
        .path('Activity')
        .subpath('admin')
        .token(token)
        .query(params)
        .build()

    return useQuery<GetActivityFeedResponse, AxiosError<ErrorResponse>>({
        ...request.Get<GetActivityFeedResponse>(
            Query.QueryKey.ActivityFeed.byFilters(params).build(),
        ),
    })
}

export const WebsiteStatsQueries = {
    ActivityFeed: {
        useGet: useGetActivityFeed,
    },
}
