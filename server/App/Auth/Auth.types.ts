import type { Request } from 'express'

/** The JWT payload a signed auth token carries. */
export type UserToken = {
    id?: string
    isAdmin: boolean
    [key: string]: unknown
}

/** An Express request carrying the token payload the guard attaches. */
export type AuthedRequest = Request & { user?: UserToken }
