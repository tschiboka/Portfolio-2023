// NAMING CONVENTION:
// Each type must be scoped to a single endpoint and direction (request or response).
// Even when the shape is identical, define separate types per endpoint to keep them
// independently evolvable and easy to trace back to a specific route.
//
//   Core entity (exported — reusable across endpoints and consumers):
//     {Entity}                          e.g. User, Settings, Category
//
//   GET:
//     Get{Entity}Response               e.g. GetSettingsResponse
//
//   POST:
//     Post{Entity}Request              e.g. PostCategoryRequest
//     Post{Entity}Response             e.g. PostCategoryResponse
//
//   PUT:
//     Put{Entity}Request               e.g. PutSettingsRequest
//     Put{Entity}Response              e.g. PutSettingsResponse
//
//   DELETE:
//     Delete{Entity}Request             e.g. DeleteLogRequest
//     Delete{Entity}Response            e.g. DeleteLogResponse
//
// If two endpoints genuinely share the same shape, create a core entity type
// and compose endpoint-specific types from it (e.g. via intersection or Pick/Omit).
//
// See .github/skills/types/SKILL.md — the feature-type file shape, the worked
// example, and the server-side statement of this same convention.

export * from './app'
export * from './projects'
export * from './table'

import type { Request, Response } from 'express'
import type { ParamsDictionary } from 'express-serve-static-core'
import type { ParsedQs } from 'qs'
import type { Dictionary, Optional } from '@common-utils/Generics'

export type TypedRequest<
    T extends {
        params?: Dictionary<string>
        body?: Dictionary
        query?: Dictionary<Optional<string>>
    } = Dictionary<never>,
> = Request<
    T extends { params: infer P } ? P : ParamsDictionary,
    unknown,
    T extends { body: infer B } ? B : unknown,
    T extends { query: infer Q } ? Q : ParsedQs
>

export type TypedResponse<T = unknown> = Response<T | ErrorResponse>

// Generic error response for all API endpoints — `message` is optional because a
// failure may carry none; callers fall back to a client message via `errorMessage`.
// `title`, `detail` and `data` are what a failure may add when the client can do
// more with it than say it out loud.
export type ErrorResponse = {
    message?: string
    /** A headline the client shows as written, where the server has one worth showing. */
    title?: string
    /** The answer itself, for the client to unfold rather than shout. */
    detail?: string
    /** Whatever the client needs in order to act on the failure. */
    data?: Dictionary
}

/** What an error carries beside its message: the client may read any of it, or none. */
export type ErrorContext = Omit<ErrorResponse, 'message'>

// The JWT payload a signed auth token carries.
export type UserToken = {
    id?: string
    isAdmin: boolean
    [key: string]: unknown
}

// The minimal subset of a user that permission checks rely on (duck-typed: a User doc or token).
export type CurrentUser = {
    _id: string
    isAdmin: boolean
}

// Generic pagination metadata for paginated API responses
export type PageMeta = {
    totalItems: number
    totalPages: number
    pageNumber: number
}

// Generic paginated response wrapper.
// TData — the row type, TContext — endpoint-specific extra metadata (e.g. summary counts).
export type PaginatedResponse<TData, TContext = undefined> = {
    data: TData[]
    meta: PageMeta
    context?: TContext
}
