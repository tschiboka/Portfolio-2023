/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { QueryClient } from '@tanstack/react-query'
import { Query } from '@common-utils'

/**
 * Whether a failed read is worth asking again. Only a network or server failure is retried; a 4xx
 * is the server's answer, and asking a second time cannot change it.
 *
 * @param failureCount - how many times this read has already failed.
 * @param error - the failure the interceptor classified.
 * @returns whether the read is asked again.
 */
const isRetryable = (failureCount: number, error: unknown): boolean => {
    const kind = Query.ApiClient.getFailureKind(error)

    return (kind === 'network' || kind === 'server') && failureCount < 2
}

/** The one query client the app runs on. */
const client = new QueryClient({
    defaultOptions: {
        queries: { retry: isRetryable },
        mutations: { retry: false },
    },
})

export const AppUtils = { client }
