import { AxiosError } from 'axios'
import { useMutation } from '@tanstack/react-query'
import { PostUserPayload, PostUserResponse } from '@api/app'
import { Query } from '@common-utils'
import type { ErrorResponse } from '@common-utils'

type UsePostProps = {
    onSuccess?: (response: PostUserResponse) => void
    onError?: (error: AxiosError<ErrorResponse>) => void
}

/**
 * Creates the account.
 *
 * @param props - the callbacks the registration reports through.
 * @returns the mutation that posts it.
 */
const usePost = ({ onSuccess, onError }: UsePostProps = {}) => {
    const request = Query.FeatureQuery().path('RegisterUser').skipToast().build()

    return useMutation<PostUserResponse, AxiosError<ErrorResponse>, PostUserPayload>({
        ...request.Post({ onSuccess, onError }),
    })
}

export const RegisterQueries = {
    usePost,
}
