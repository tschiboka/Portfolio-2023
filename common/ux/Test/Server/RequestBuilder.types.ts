import type { JsonBodyType, RequestHandler } from 'msw'
import type { Dictionary, VoidFunction } from '@common-utils'
import type { MockBuilderType } from '@common-mocks/MockBuilder'

export enum HttpMethods {
    GET = 'get',
    POST = 'post',
    PUT = 'put',
    PATCH = 'patch',
    DELETE = 'delete',
}

/** The only part of a mock builder a handler needs: the finished body. */
export type RequestBodyBuilder = Pick<MockBuilderType<Dictionary>, 'build'>

/**
 * What a faked endpoint answers, and what it insists on receiving.
 *
 * `build()` turns this into an MSW handler. The resolver withholds the answer while `hold` is
 * set, fails the call outright on `error`, and otherwise answers `response` once the body sent
 * equals `request`.
 */
export type RequestBuilderProps<T extends JsonBodyType> = {
    path: string
    method: HttpMethods
    response: MockBuilderType<T> | T
    /** The body the caller must send; a mismatch is answered with `400`. */
    request?: RequestBodyBuilder
    /** Fails the call at the transport, as a dead network would. Outranks `request`. */
    error?: Error
    status?: number
    /** Answer one call, then step aside. */
    once?: boolean
    /** Withhold the answer until `release()`, so a test can inspect the pending state. */
    hold?: boolean
}

export type RequestBuilderResult<T extends JsonBodyType> = {
    build: () => RequestHandler
    updateResponse: (
        modifier: (builder: MockBuilderType<T>) => MockBuilderType<T>,
    ) => RequestBuilderResult<T>
    /** The same endpoint, failing — derived where it is used rather than declared again. */
    reject: <TReject extends JsonBodyType>(
        status: number,
        response: MockBuilderType<TReject> | TReject,
    ) => Buildable
    release: VoidFunction
    /** How many calls have reached this handler. */
    callCount: () => number
}

export type Buildable = Pick<RequestBuilderResult<JsonBodyType>, 'build'>
