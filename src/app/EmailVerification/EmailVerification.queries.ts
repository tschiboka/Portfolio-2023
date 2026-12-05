import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { ClientMessage, ErrorResponse, Query, QueryKey, errorMessage } from '@common-utils'
import type { AxiosError } from 'axios'
import type { PostConfirmRequest, PostConfirmResponse } from '@common-types'

/** Confirms the token; the screen decides when to fire it and where to go afterwards. */
const usePost = () => {
    const [message, setMessage] = useState('')
    const request = Query.FeatureQuery().path('ConfirmRegistration').build()

    const result = useMutation<
        PostConfirmResponse,
        AxiosError<ErrorResponse>,
        PostConfirmRequest
    >({
        mutationKey: QueryKey.ConfirmRegistration.build(),
        ...request.Post({
            onSuccess: () => setMessage(ClientMessage.Success.Verified('email')),
            onError: (error) =>
                setMessage(errorMessage(error, ClientMessage.Failure.Verify('email'))),
        }),
    })

    return { ...result, message }
}

export const EmailVerificationQueries = {
    Verify: {
        usePost,
    },
}
