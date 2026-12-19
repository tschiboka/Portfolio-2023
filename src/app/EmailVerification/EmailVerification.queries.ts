import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { PostConfirmPayload, PostConfirmResponse } from '@api/app'
import { ClientMessage, ErrorResponse, Query } from '@common-utils'
import type { AxiosError } from 'axios'

/**
 * Redeems the token the link carried.
 *
 * @returns the mutation that redeems it.
 */
const usePost = () => {
    const [message, setMessage] = useState('')
    const request = Query.FeatureQuery().path('ConfirmRegistration').skipToast().build()

    const result = useMutation<PostConfirmResponse, AxiosError<ErrorResponse>, PostConfirmPayload>({
        mutationKey: Query.QueryKey.ConfirmRegistration.build(),
        ...request.Post({
            onSuccess: () => setMessage(ClientMessage.Success.Verified('email')),
            onError: (error) =>
                setMessage(Query.getErrorMessage(error, ClientMessage.Failure.Verify('email'))),
        }),
    })

    return { ...result, message }
}

export const EmailVerificationQueries = {
    Verify: {
        usePost,
    },
}
