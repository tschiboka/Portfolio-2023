import { AxiosError } from 'axios'
import { useQuery } from '@tanstack/react-query'
import { isTruthy, Query } from '@common-utils'
import type { ErrorResponse } from '@common-utils'
import type { GetSessionResponse } from '@common-types'

/**
 * Rehydrates the session from a stored token, re-asking on the interval the settings name, so the
 * server decides when the session ends rather than the browser.
 *
 * @param token - the stored token, which also holds the query idle until one arrives.
 * @param heartbeatMs - how often to ask again, as the session's own settings state.
 */
const useGet = (token?: string, heartbeatMs?: number) =>
    useQuery<GetSessionResponse, AxiosError<ErrorResponse>>({
        ...Query.FeatureQuery()
            .path('RehydrateSession')
            .token(token)
            .build()
            .Get<GetSessionResponse>(Query.QueryKey.RehydrateSession.build()),
        enabled: isTruthy(token),
        refetchInterval: heartbeatMs,
        retry: false,
    })

export const SessionQueries = {
    useGet,
}
