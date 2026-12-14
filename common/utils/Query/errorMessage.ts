import type { AxiosError } from 'axios'
import type { ErrorResponse } from './MergeStatus.types'

/**
 * The message to show for a failed request: the server's, falling back to a
 * client-side string when the response carries none.
 *
 * @example
 * setMessage(getErrorMessage(error, ClientMessage.Failure.Verify('email')))
 */
export const getErrorMessage = (error: AxiosError<ErrorResponse>, fallback: string): string =>
    error.response?.data?.message ?? fallback
