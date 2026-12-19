import type { Document } from 'mongoose'
import type { GetLogRequest } from '@api/app'
import type { Defined } from '@common-utils'

/** Mongoose document shape for an error log entry. */
export type ILog = Document & {
    timestamp: string
    name: string
    message: string
    stack: string
}

/** The query parameters of GET /api/log. */
export type GetLogQuery = Defined<GetLogRequest['query']>
