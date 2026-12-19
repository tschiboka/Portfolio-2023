/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import type { ErrorContext } from './ApiError.types'
import type { HttpStatusCode } from '../HttpStatus'

/**
 * Internal throwable error carrying the HTTP status and message for the central error middleware
 * to emit. Not part of the route-facing API — routes throw the `ApiResponder` helpers instead.
 */
export class ApiError extends Error {
    readonly status: HttpStatusCode

    /** What rides with the message: a title, the long answer, and whatever the client acts on. */
    readonly context: ErrorContext

    constructor(status: HttpStatusCode, message: string, context: ErrorContext = {}) {
        super(message)
        this.name = 'ApiError'
        this.status = status
        this.context = context
    }
}
