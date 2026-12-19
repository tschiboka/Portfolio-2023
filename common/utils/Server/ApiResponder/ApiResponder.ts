/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { ApiError } from '../ApiError'
import { HttpStatus } from '../HttpStatus'
import { ResolveErrorMessage } from '../ResolveErrorMessage'
import { isUndefined } from '../../Predicate'
import { ApiMessage } from '../../Messages/ApiMessage'
import type { Response } from 'express'
import type { ErrorContext } from '../ApiError'
import type { Dictionary } from '../../Generics'

/**
 * Single route-facing abstraction for API response behaviour.
 * Error methods throw an internal {@link ApiError} (handled by the central error middleware);
 * success methods emit the actual HTTP response.
 */
export const ApiResponder = {
    notFound: (resource: string, context?: ErrorContext): ApiError =>
        new ApiError(HttpStatus.NOT_FOUND, ApiMessage.notFound(resource), context),
    badRequest: (input: unknown, context?: ErrorContext): ApiError =>
        new ApiError(HttpStatus.BAD_REQUEST, ResolveErrorMessage(input), {
            title: ApiMessage.invalidRequest(),
            ...context,
        }),
    invalidId: (resource: string, context?: ErrorContext): ApiError =>
        new ApiError(HttpStatus.BAD_REQUEST, ApiMessage.invalidId(resource), context),
    forbidden: (context?: ErrorContext): ApiError =>
        new ApiError(HttpStatus.FORBIDDEN, ApiMessage.forbidden(), context),
    unauthorized: (reason: string, context?: ErrorContext): ApiError =>
        new ApiError(HttpStatus.UNAUTHORIZED, reason, context),
    conflict: (message: string, context?: ErrorContext): ApiError =>
        new ApiError(HttpStatus.CONFLICT, message, context),
    internalServerError: (message = 'Internal Server Error', context?: ErrorContext): ApiError =>
        new ApiError(HttpStatus.INTERNAL_SERVER_ERROR, message, context),
    unavailable: (resource: string, context?: ErrorContext): ApiError =>
        new ApiError(HttpStatus.SERVICE_UNAVAILABLE, ApiMessage.unavailable(resource), context),
    ok: <TData extends Dictionary>(res: Response, data: TData): Response =>
        res.status(HttpStatus.OK).json(data),
    created: (res: Response, data?: Dictionary): Response =>
        isUndefined(data)
            ? res.status(HttpStatus.CREATED).send()
            : res.status(HttpStatus.CREATED).json(data),
    text: (res: Response, text: string): Response =>
        res.status(HttpStatus.OK).set('Content-Type', 'text/plain').send(text),
}
