import { AxiosError } from 'axios'
import { useMutation } from '@tanstack/react-query'
import { Query } from '@common-utils'
import { ContactTransformers } from './Contact.transformers'
import type { ErrorResponse } from '@common-utils'
import type { PostMessageResponse } from '@common-types'
import type { ContactFormData } from './Contact.types'

type UsePostProps = {
    onSuccess?: (response: PostMessageResponse) => void
    onError?: (error: AxiosError<ErrorResponse>) => void
}

/**
 * Sends a contact message to the API.
 *
 * @param props - the callbacks the send reports through.
 * @returns the mutation that posts it.
 */
const usePost = ({ onSuccess, onError }: UsePostProps = {}) => {
    const request = new Query.RequestBuilder('Message').skipToast().build()

    return useMutation<PostMessageResponse, AxiosError<ErrorResponse>, ContactFormData>({
        mutationFn: (data) =>
            request
                .post<PostMessageResponse>(ContactTransformers.Post(data))
                .then((res) => res.data),
        onSuccess,
        onError,
    })
}

export const ContactQueries = {
    usePost,
}
