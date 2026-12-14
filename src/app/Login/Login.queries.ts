import { AxiosError } from 'axios'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Query } from '@common-utils'
import type { ErrorResponse } from '@common-utils'
import type { GetSettingsResponse, PostLoginRequest, PostLoginResponse } from '@common-types'

/**
 * The settings the login screen reads before it shows the form.
 *
 * @returns the query that fetches them.
 */
const useGet = () =>
    useQuery<GetSettingsResponse, AxiosError<ErrorResponse>>({
        ...Query.FeatureQuery()
            .path('Settings')
            .build()
            .Get<GetSettingsResponse>(Query.QueryKey.AppSettings.build()),
    })

type UsePostProps = {
    onSuccess?: (response: PostLoginResponse) => void
    onError?: (error: AxiosError<ErrorResponse>) => void
}
/**
 * Signs the reader in.
 *
 * @param props - the callbacks the sign-in reports through.
 * @returns the mutation that posts it.
 */
const usePost = ({ onSuccess, onError }: UsePostProps = {}) => {
    const request = Query.FeatureQuery().path('Login').skipToast().build()

    return useMutation<PostLoginResponse, AxiosError<ErrorResponse>, PostLoginRequest>({
        ...request.Post({ onSuccess, onError }),
    })
}

export const LoginQueries = {
    usePost,
    Settings: {
        useGet,
    },
}
