import { ApiMessage, Server } from '@common-utils'

/** The refusal an unreadable token earns. */
const buildInvalidTokenRefusal = () =>
    Server.ApiResponder.unauthorized(ApiMessage.invalid('token'), {
        title: 'That token cannot be read',
        detail: 'The session token sent could not be verified, so sign in again.',
        data: { reason: 'invalid' },
    })

export const AuthUtils = { buildInvalidTokenRefusal }
