import { useMutation } from '@tanstack/react-query'
import { Query } from '@common-utils'
import { Session } from '@shared-context'
import type { AxiosError, AxiosResponse } from 'axios'
import type { PostBackfillResponse, PostDailyBreakdownResponse } from '@common-types'
import type { ErrorResponse } from '@common-utils'
import type { UsePost } from './Admin.types'

/**
 * Records the day's figures, so the breakdown can be read back later.
 *
 * @param props - the callbacks the post reports through.
 * @returns the mutation that sends them.
 */
const useDailyBreakdown = ({ onSuccess, onError }: UsePost<PostDailyBreakdownResponse> = {}) => {
    const token = Session.useContext().session?.token

    return useMutation<AxiosResponse<PostDailyBreakdownResponse>, AxiosError<ErrorResponse>, void>({
        mutationFn: () =>
            new Query.RequestBuilder('Schedule')
                .setSubpath('daily-breakdown')
                .withAuthToken(token)
                .build()
                .post<PostDailyBreakdownResponse>(),
        onSuccess,
        onError,
    })
}

/**
 * Fills in the days that were never recorded.
 *
 * @param props - the callbacks the post reports through.
 * @returns the mutation that asks for them.
 */
const useBackfill = ({ onSuccess, onError }: UsePost<PostBackfillResponse> = {}) => {
    const token = Session.useContext().session?.token

    return useMutation<AxiosResponse<PostBackfillResponse>, AxiosError<ErrorResponse>, void>({
        mutationFn: () =>
            new Query.RequestBuilder('Breakdowns')
                .setSubpath('backfill')
                .withAuthToken(token)
                .build()
                .post<PostBackfillResponse>(),
        onSuccess,
        onError,
    })
}

export const AdminQueries = {
    DailyBreakdown: {
        usePost: useDailyBreakdown,
    },
    Backfill: {
        usePost: useBackfill,
    },
}
