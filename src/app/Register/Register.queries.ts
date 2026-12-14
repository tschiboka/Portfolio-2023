import { AxiosError } from 'axios'
import { useMutation } from '@tanstack/react-query'
import { Query } from '@common-utils'
import type { ErrorResponse } from '@common-utils'
import type { PostUserRequest, PostUserResponse } from '@common-types'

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

    return useMutation<PostUserResponse, AxiosError<ErrorResponse>, PostUserRequest>({
        ...request.Post({ onSuccess, onError }),
    })
}

export const RegisterQueries = {
    usePost,
}
