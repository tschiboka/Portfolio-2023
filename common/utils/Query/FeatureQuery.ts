import { isDefined } from '@common-utils'
import { RequestBuilder } from './RequestBuilder'
import { extractAxiosData } from './extractAxiosData'
import type { AxiosError } from 'axios'
import type { UseMutationOptions, UseQueryOptions } from '@tanstack/react-query'
import type {
    FeatureQueryBuilt,
    FeatureQueryChainer,
    MutationOptions,
    QueryOptions,
} from './FeatureQuery.types'
import type { CacheKey } from './QueryKey.types'
import type { ErrorResponse } from './MergeStatus.types'
import type { Dictionary, Optional } from '../Generics'
import type { PathKey, ServerGroup } from '../Paths'

/**
 * Chainable builder for a feature's `.queries.ts` — configures the request and
 * hands back verb factories whose output feeds `useQuery` / `useMutation`.
 *
 * @example
 * const categories = FeatureQuery().path(Paths.Api.Categories).token(token).build()
 * const { data } = useQuery(categories.Get(QueryKey.Categories.build()))
 * const { mutate } = useMutation(categories.Post({ onSuccess }))
 */
export const FeatureQuery = () => {
    let path: Optional<PathKey>
    let group: ServerGroup = 'Api'
    let subpath: Optional<string>
    let token: Optional<string>
    let query: Dictionary = {}
    let skipToast = false

    const buildRequest = () => {
        const builder = new RequestBuilder(path!, group)
            .setSubpath(subpath ?? '')
            .withAuthToken(token)
            .setQuery(query)

        if (skipToast) builder.skipToast()

        return builder.build()
    }

    const buildMutation =
        <TRequest extends object, TResponse>(verb: 'post' | 'put' | 'patch') =>
        (
            options?: MutationOptions<TRequest, TResponse>,
        ): UseMutationOptions<TResponse, AxiosError<ErrorResponse>, TRequest> => ({
            mutationFn: (payload) =>
                buildRequest()[verb]<TResponse>(payload).then(extractAxiosData),
            ...options,
        })

    const featureQuery: FeatureQueryChainer = {
        path(value: PathKey) {
            path = value
            return featureQuery
        },
        group(value: ServerGroup) {
            group = value
            return featureQuery
        },
        subpath(value: string) {
            subpath = value
            return featureQuery
        },
        token(value?: string) {
            token = value
            return featureQuery
        },
        /**
         * Sets the query-string parameters the request is sent with.
         * These are not the cache key — pass filters to `Get`'s key as well.
         */
        query(value: Dictionary) {
            query = value
            return featureQuery
        },
        /** Runs this request without a toast, for a caller that shows the failure itself. */
        skipToast() {
            skipToast = true
            return featureQuery
        },
        build(): FeatureQueryBuilt {
            if (!isDefined(path)) throw new Error('FeatureQuery: path is required')

            const Get = <TResponse>(
                queryKey: CacheKey,
                options?: QueryOptions<TResponse>,
            ): UseQueryOptions<TResponse, AxiosError<ErrorResponse>> => ({
                queryKey,
                queryFn: () => buildRequest().get<TResponse>().then(extractAxiosData),
                ...options,
            })

            const Delete = <TResponse = void>(
                options?: MutationOptions<void, TResponse>,
            ): UseMutationOptions<TResponse, AxiosError<ErrorResponse>, void> => ({
                mutationFn: () => buildRequest().delete<TResponse>().then(extractAxiosData),
                ...options,
            })

            return {
                Get,
                Post: buildMutation('post'),
                Put: buildMutation('put'),
                Patch: buildMutation('patch'),
                Delete,
            }
        },
    }

    return featureQuery
}
