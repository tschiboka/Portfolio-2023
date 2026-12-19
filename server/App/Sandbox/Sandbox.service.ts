import { ApiMessage, Server } from '@common-utils'
import type { GetSandboxResponse } from '@api/app'

/**
 * Answers the failure a case names, so the client's interceptor has a real one to classify.
 *
 * Every other case answers as a success, which is what the story's happy path reads.
 */
export const SandboxService = {
    answer: (sandboxCase: string): GetSandboxResponse => {
        if (sandboxCase === 'bad-request')
            throw Server.ApiResponder.badRequest(ApiMessage.badRequest('The request was refused'))

        if (sandboxCase === 'invalid-request')
            throw Server.ApiResponder.badRequest('request/body/email must be a string', {
                detail: 'The request body carried a field the schema could not accept.',
                data: { errors: [{ path: 'email', message: 'must be a string' }] },
            })

        if (sandboxCase === 'forbidden') throw Server.ApiResponder.forbidden()

        if (sandboxCase === 'unauthorized')
            throw Server.ApiResponder.unauthorized(ApiMessage.missingToken(), {
                title: 'The sandbox says no',
                detail: 'No token was sent, so nothing was read.',
                data: { case: 'unauthorized' },
            })

        if (sandboxCase === 'server')
            throw Server.ApiResponder.internalServerError(
                ApiMessage.failed('read the sandbox answer'),
                {
                    title: 'The sandbox refused',
                    detail: 'CastError: Cast to ObjectId failed for value "home" at path "_id"',
                    data: { case: 'server' },
                },
            )

        return { case: sandboxCase, answered: true }
    },
}
