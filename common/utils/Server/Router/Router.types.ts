import type {
    NextFunction,
    Request,
    RequestHandler,
    Response,
    Router as ExpressRouter,
} from 'express'
import type { ParamsDictionary } from 'express-serve-static-core'
import type { ParsedQs } from 'qs'
import type { ErrorResponse } from '@api/app'
import type { Arrayable, Dictionary } from '../../Generics'

/** A request typed by the operation's generated request: its body, path params and query. */
export type TypedRequest<T extends object = Dictionary<never>> = Request<
    T extends { params: infer P } ? P : T extends { path: infer P } ? P : ParamsDictionary,
    unknown,
    T extends { body: infer B } ? B : unknown,
    T extends { query: infer Q } ? Q : ParsedQs
>

/** A response carrying the operation's success body, or the shared error. */
export type TypedResponse<T = unknown> = Response<T | ErrorResponse>

/** A handler whose request and response come from the contract pair. */
export type TypedHandler<TRequest extends object, TResponse> = (
    req: TypedRequest<TRequest>,
    res: TypedResponse<TResponse>,
    next: NextFunction,
) => unknown

type TypedMethod = {
    <TRequest extends object, TResponse>(
        path: string,
        handler: TypedHandler<TRequest, TResponse>,
    ): TypedRouter
    <TRequest extends object, TResponse>(
        path: string,
        middleware: Arrayable<RequestHandler>,
        handler: TypedHandler<TRequest, TResponse>,
    ): TypedRouter
}

export type TypedRouter = Omit<ExpressRouter, 'all' | 'delete' | 'get' | 'patch' | 'post' | 'put'> &
    RequestHandler & {
        all: TypedMethod
        delete: TypedMethod
        get: TypedMethod
        patch: TypedMethod
        post: TypedMethod
        put: TypedMethod
    }
