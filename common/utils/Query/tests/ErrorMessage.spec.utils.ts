import { isDefined } from '@common-utils'
import type { AxiosError } from 'axios'
import type { ErrorResponse } from '../MergeStatus.types'

const FALLBACK = 'Something went wrong'

const buildAxiosError = (data?: Partial<ErrorResponse>): AxiosError<ErrorResponse> =>
    ({
        response: isDefined(data) ? { data } : undefined,
    }) as AxiosError<ErrorResponse>

export const ErrorMessageTestUtils = { FALLBACK, buildAxiosError }
