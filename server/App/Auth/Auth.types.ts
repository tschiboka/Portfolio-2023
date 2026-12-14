import type { Request } from 'express'
import type { UserToken } from '@common-types'

/** An Express request carrying the token payload the guard attaches. */
export type AuthedRequest = Request & { user?: UserToken }
