import jwt, { TokenExpiredError } from 'jsonwebtoken'
import { ApiMessage, DateTime, Server, isError, isInstanceOf, isString } from '@common-utils'
import { AuthUtils } from './Auth.utils'
import type { Request, Response, NextFunction } from 'express'
import type { AuthedRequest, UserToken } from './Auth.types'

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

        let decoded: unknown
        try {
            decoded = jwt.verify(token, process.env.JWT_PRIVATE_KEY as string)
        } catch (error) {
            if (isInstanceOf(error, TokenExpiredError)) {
                const expiredAt = DateTime.Format.to('DisplayTimeStamp', error.expiredAt) ?? ''

                throw Server.ApiResponder.unauthorized(ApiMessage.expired('token'), {
                    title: 'Your session has expired',
                    detail: `The session expired at ${expiredAt} - sign in again to carry on.`,
                    data: { reason: 'expired', expiredAt: error.expiredAt.toISOString() },
                })
            }

            if (isError(error)) throw AuthUtils.buildInvalidTokenRefusal()
            throw error
        }

        if (isString(decoded)) throw AuthUtils.buildInvalidTokenRefusal()

        ;(req as AuthedRequest).user = decoded as UserToken

        // Outside the try: a refusal thrown by the next middleware is not a bad token.
        next()
    },
    /** Throws FORBIDDEN unless the authenticated user is an admin. */
    authorise: (req: Request, _: Response, next: NextFunction): void => {
        const isAdmin = (req as AuthedRequest).user?.isAdmin
        if (!isAdmin) throw Server.ApiResponder.forbidden()
        next()
    },
    /** Authenticates the bearer JWT, then throws FORBIDDEN unless the user is an admin. */
    requireAdmin: (req: Request, res: Response, next: NextFunction): void =>
        AuthMiddleware.authenticate(req, res, () => AuthMiddleware.authorise(req, res, next)),
}
