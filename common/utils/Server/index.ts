import { ApiError } from './ApiError'
import { ApiResponder } from './ApiResponder'
import { HttpStatus } from './HttpStatus'
import { Permissions } from './Permissions'
import { Repository } from './Repository'
import { ResolveErrorMessage } from './ResolveErrorMessage'

/**
 * The server-side vocabulary: the error an answer carries, the responder that sends it, the
 * status codes, the repository a model is reached through, the ownership rules, and the reader
 * that turns anything thrown into a message.
 *
 * @example
 * throw Server.ApiResponder.forbidden()
 */
export const Server = {
    ApiError,
    ApiResponder,
    HttpStatus,
    Permissions,
    Repository,
    ResolveErrorMessage,
}

export type { ErrorContext } from './ApiError'
export type { HttpStatusCode } from './HttpStatus'
export type { CurrentUser, OwnedResource } from './Permissions'
export type { TypedHandler, TypedRequest, TypedResponse, TypedRouter } from './Router'
export type {
    CrudRepository,
    Deleteable,
    DocFrom,
    Filter,
    ModelLike,
    RepositoryBuilder,
    Saveable,
} from './Repository'
export type { ValidationResultLike } from './ResolveErrorMessage'
