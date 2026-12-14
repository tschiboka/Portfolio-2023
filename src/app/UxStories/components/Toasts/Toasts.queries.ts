import { useMutation } from '@tanstack/react-query'
import { ClientMessage } from '@common-utils'
import { Query } from '@common-utils/Query'
import { Notifications } from '@shared-context'
import type { AxiosError, AxiosResponse } from 'axios'
import type { GetSandboxResponse } from '@common-types'
import type { ErrorResponse } from '@common-utils/Query'

/**
 * Sends one sandbox case, and says so when it answers: a failure is the interceptor's to raise.
 *
 * The GET is fired on demand rather than on render, so it is a mutation named for its verb.
 *
 * @returns the mutation, whose variable is the case the sandbox should answer.
 */
const useGet = () => {
    const { notify } = Notifications.useContext()

    return useMutation<AxiosResponse<GetSandboxResponse>, AxiosError<ErrorResponse>, string>({
        mutationFn: (sandboxCase) =>
            new Query.RequestBuilder('Sandbox')
                .setSubpath(sandboxCase)
                .build()
                .get<GetSandboxResponse>(),
        onSuccess: (response) =>
            notify({
                variant: 'success',
                title: ClientMessage.Success.Verified('round trip'),
                message: `The ${response.data.case} case answered`,
                kind: 'OK',
                status: `${response.status} ${response.statusText}`,
            }),
    })
}

export const ToastsQueries = { Sandbox: { useGet } }
