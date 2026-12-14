import jwt, { TokenExpiredError } from 'jsonwebtoken'
import { ApiMessage, DateTime, Server, isError, isInstanceOf, isString } from '@common-utils'
import type { Request, Response, NextFunction } from 'express'
import type { UserToken } from '@common-types'
import type { AuthedRequest } from './Auth.types'

/** Auth and authorisation middlewares, shared by every guarded router. */
export const AuthMiddleware = {
    /** Verifies the bearer JWT and attaches its payload to `req.user`; throws UNAUTHORIZED otherwise. */
    authenticate: (req: Request, res: Response, next: NextFunction): void => {
        const token = req.header('x-auth-token')
        if (!token)
            throw Server.ApiResponder.unauthorized(ApiMessage.missingToken(), {
                title: 'Sign in to continue',
                detail: 'No session token came with the request, so sign in to continue.',
                data: { reason: 'missing' },
            })

        try {
            const decoded = jwt.verify(token, process.env.JWT_PRIVATE_KEY as string)
            if (isString(decoded))
                throw Server.ApiResponder.unauthorized(ApiMessage.invalid('token'), {
                    title: 'That token cannot be read',
                    detail: 'The session token sent could not be verified, so sign in again.',
                    data: { reason: 'invalid' },
                })
            ;(req as AuthedRequest).user = decoded as unknown as UserToken

            next()
        } catch (error) {
            if (isInstanceOf(error, TokenExpiredError)) {
                const expiredAt = DateTime.Format.to('DisplayTimeStamp', error.expiredAt) ?? ''

                throw Server.ApiResponder.unauthorized(ApiMessage.expired('token'), {
                    title: 'Your session has expired',
                    detail: `The session expired at ${expiredAt} - sign in again to carry on.`,
                    data: { reason: 'expired', expiredAt: error.expiredAt.toISOString() },
                })
            }

            if (isError(error))
                throw Server.ApiResponder.unauthorized(ApiMessage.invalid('token'), {
                    title: 'That token cannot be read',
                    detail: 'The session token sent could not be verified, so sign in again.',
                    data: { reason: 'invalid' },
                })
            throw error
        }
    },
    /** Throws FORBIDDEN unless the authenticated user is an admin. */
    authorise: (req: Request, _: Response, next: NextFunction): void => {
        const isAdmin = (req as AuthedRequest).user?.isAdmin
        if (!isAdmin) throw Server.ApiResponder.forbidden()
        next()
    },
}
