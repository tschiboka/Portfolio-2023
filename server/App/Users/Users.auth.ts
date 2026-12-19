import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { Server, ApiMessage, DateTime, isUndefined } from '@common-utils'
import { UsersModel } from './Users.model'
import { UsersConstants } from './Users.constants'
import { SettingsConstants } from '../Settings'
import type { Request } from 'express'
import type { Nullable, Optional } from '@common-utils'
import type { CurrentUser } from '@common-utils/Server/Permissions'
import type { IUser, RegistrationPayload } from './Users.types'
import type { UserToken } from '../Auth'

/**
 * Auth utilities for users - grouped by concern: `password`, `token`, `user`.
 * Reads like sentences: `UsersAuth.password.hash(plain)`, `UsersAuth.token.generate({...})`.
 */
export const UsersAuth = {
    password: {
        SALT_ROUNDS: UsersConstants.password.saltRounds,
        /** Hashes a plain-text password with bcrypt. */
        hash: (plain: string): Promise<string> =>
            bcrypt.hash(plain, UsersConstants.password.saltRounds),
        /** Verifies a plain-text password against a stored bcrypt hash. */
        verify: (plain: string, hash: string): Promise<boolean> => bcrypt.compare(plain, hash),
    },
    token: {
        /** Signs a user token as an auth JWT that expires after the given lifetime. */
        generate: (userToken: UserToken, expiresInMs: number): string => {
            const secret = process.env.JWT_PRIVATE_KEY
            if (!secret) throw Error(ApiMessage.jwtSecretMissing())
            return jwt.sign(userToken, secret, {
                expiresIn: DateTime.Units.Ms.toSec(expiresInMs),
            })
        },
        /** Verifies an auth JWT and returns its payload, reading the JWT secret here. */
        verify: (token: string): unknown => {
            const secret = process.env.JWT_PRIVATE_KEY
            if (!secret) throw Error(ApiMessage.jwtSecretMissing())
            return jwt.verify(token, secret)
        },
        /** Builds a registration token payload with the settings' expiry, rejecting an invalid expiry. */
        buildRegistration: (
            payload: RegistrationPayload,
            expiresMs: Optional<number>,
        ): UserToken => {
            const iat = Math.floor(DateTime.Units.Ms.toSec(Date.now()))
            if (
                isUndefined(expiresMs) ||
                expiresMs < SettingsConstants.fieldLimits.registrationTokensExpireInMs.min
            )
                throw Server.ApiResponder.badRequest(ApiMessage.invalid('expiration time'))
            return { expires: iat + DateTime.Units.Ms.toSec(expiresMs), ...payload }
        },
    },
    user: {
        /** Resolves the full user document from the bearer token on the request. */
        get: async (req: Request): Promise<Nullable<IUser>> => {
            const token = req.headers['x-auth-token'] as string
            const secret = process.env.JWT_PRIVATE_KEY
            if (!secret) throw Error(ApiMessage.jwtSecretMissing())

            const decoded = jwt.decode(token) as UserToken
            return await UsersModel.findById(decoded.id)
        },
        /** Gets and shapes the current user from the request, throwing NOT_FOUND if absent. */
        getCurrent: async (req: Request): Promise<CurrentUser> => {
            const user = await UsersAuth.user.get(req)
            if (!user) throw Server.ApiResponder.notFound('user')

            return { _id: String(user._id), isAdmin: user.isAdmin }
        },
    },
}
