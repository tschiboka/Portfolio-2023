import express from 'express'
import { Server } from '@common-utils'
import { BreakdownService } from './Breakdown.service'
import { AuthMiddleware } from '../Auth'
import type { PostBackfillReq, PostBackfillRes } from './Breakdown.types'

export const BreakdownRouter = express
    .Router()
    // Rebuilds the daily breakdown from raw visit and like records.
    .post(
        '/backfill',
        [AuthMiddleware.authenticate, AuthMiddleware.authorise],
        async (_req: PostBackfillReq, res: PostBackfillRes) => {
            const data = await BreakdownService.backfill()
            Server.ApiResponder.ok(res, data)
        },
    )
