import { useMutation, useQuery } from '@tanstack/react-query'
import {
    GetLikeResponse,
    GetLikeSummaryResponse,
    PostLikeRequest,
    PostLikeResponse,
} from '@common-types'
import { ErrorResponse, isTruthy, Query } from '@common-utils'
import { Session } from '@shared-context'
import type { AxiosError } from 'axios'

/**
 * Registers a like against a page path.
 *
 * @returns the mutation that posts the like.
 */
const usePostLike = () => {
    const token = Session.useContext().session?.token
    const request = Query.FeatureQuery().path('Like').token(token).build()

    return useMutation<PostLikeResponse, AxiosError<ErrorResponse>, PostLikeRequest>({
        mutationKey: Query.QueryKey.Likes.build(),
        ...request.Post(),
    })
}

/**
 * Reads the like count for one page path.
 *
 * @param path - the page whose count is read, which also holds the query idle until one arrives.
 * @returns the query carrying that page's likes.
 */
const useGetLikes = (path: string) => {
    const request = Query.FeatureQuery().path('Like').query({ path }).build()

    return useQuery<GetLikeResponse, AxiosError<ErrorResponse>>({
        ...request.Get<GetLikeResponse>(Query.QueryKey.Likes.byFilters({ path }).build()),
        enabled: isTruthy(path),
    })
}

/**
 * Reads like counts for every page, keyed by path.
 *
 * @returns the query carrying every page's likes.
 */
const useGetLikeSummary = () => {
    const request = Query.FeatureQuery().path('Like').build()

    return useQuery<GetLikeSummaryResponse, AxiosError<ErrorResponse>>(
        request.Get<GetLikeSummaryResponse>(Query.QueryKey.Likes.build()),
    )
}

export const LikeQueries = {
    usePost: usePostLike,
    useGet: useGetLikes,
    Summary: {
        useGet: useGetLikeSummary,
    },
}
