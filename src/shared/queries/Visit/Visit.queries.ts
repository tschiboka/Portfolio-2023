import { useEffect } from 'react'
import { AxiosError } from 'axios'
import { detectIncognito } from 'detectincognitojs'
import { useQuery, useMutation } from '@tanstack/react-query'
import { GetVisitResponse, GetVisitSummaryResponse, PostVisitResponse } from '@common-types'
import { Browser, isTruthy, Query } from '@common-utils'

/**
 * Posts one visit for a path.
 *
 * @param path - the route the visitor opened.
 * @returns the recorded visit, as the server answered it.
 */
const postVisit = async (path: string): Promise<PostVisitResponse> => {
    const request = new Query.RequestBuilder('Visit').build()
    const res = await request.post<PostVisitResponse>({ path })
    return res.data
}

/**
 * The mutation that records a visit, for a caller that wants the state of the write.
 */
const usePostVisit = () =>
    useMutation<PostVisitResponse, AxiosError, { path: string }>({
        mutationFn: ({ path }) => postVisit(path),
    })

/**
 * Records a visit for the given path, once per change. Skips local development
 * and private browsing so local traffic and incognito sessions stay out of the stats.
 *
 * @param path - the route to record, which also decides when the effect re-runs.
 * @example
 * useRecordVisit(location.pathname)
 */
const useRecordVisit = (path: string) => {
    const { mutate } = usePostVisit()

    useEffect(() => {
        if (!path || Browser.isLocalhost()) return

        void detectIncognito().then((result) => {
            if (!result.isPrivate) mutate({ path })
        })
    }, [path, mutate])
}

/**
 * Fetches the visit count of one path, and holds the query idle until a path arrives.
 *
 * @param path - the route whose count is read.
 * @returns the query carrying that path's visits.
 */
const useGetVisits = (path: string) => {
    const request = new Query.RequestBuilder('Visit').setQuery({ path }).build()

    return useQuery<GetVisitResponse, AxiosError>({
        queryKey: Query.QueryKey.Visits.byFilters({ path }).build(),
        queryFn: async () => {
            const res = await request.get<GetVisitResponse>()
            return res.data
        },
        enabled: isTruthy(path),
    })
}

/**
 * Fetches the totals the admin screen reads: every visit, per path.
 *
 * @returns the query carrying the whole visit summary.
 */
const useGetVisitSummary = () => {
    const request = new Query.RequestBuilder('Visit').build()

    return useQuery<GetVisitSummaryResponse, AxiosError>({
        queryKey: Query.QueryKey.Visits.build(),
        queryFn: async () => {
            const res = await request.get<GetVisitSummaryResponse>()
            return res.data
        },
    })
}

export const VisitQueries = {
    useGet: useGetVisits,
    usePost: useRecordVisit,
    Summary: {
        useGet: useGetVisitSummary,
    },
}
