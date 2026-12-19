import { AxiosError } from 'axios'
import { useMutation } from '@tanstack/react-query'
import { Query } from '@common-utils'
import type { PostTypistRoundPayload, PostTypistRoundResponse } from '@api/projects'
import type { ErrorResponse } from '@common-utils'

type UsePostProps = {
    onSuccess?: (response: PostTypistRoundResponse) => void
    onError?: (error: AxiosError<ErrorResponse>) => void
}

/**
 * Submits a completed round of keystrokes.
 *
 * @param props - the callbacks the round reports through.
 * @returns the mutation that posts it.
 */
const usePost = ({ onSuccess, onError }: UsePostProps = {}) => {
    const request = Query.FeatureQuery().path('Typist').group('Projects').subpath('/round').build()

    return useMutation<PostTypistRoundResponse, AxiosError<ErrorResponse>, PostTypistRoundPayload>({
        mutationKey: Query.QueryKey.TypistRound.build(),
        ...request.Post({ onSuccess, onError }),
    })
}

export const TypistQueries = {
    usePost,
}
