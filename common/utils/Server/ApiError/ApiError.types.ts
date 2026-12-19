import type { ErrorResponse } from '@api/app'

/** What an error carries beside its message: the client may read any of it, or none. */
export type ErrorContext = Omit<ErrorResponse, 'message'>
