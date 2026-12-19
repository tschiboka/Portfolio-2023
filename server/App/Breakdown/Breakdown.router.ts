import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { BreakdownService } from './Breakdown.service'
import { AuthMiddleware } from '../Auth'
import type { PostBackfillRequest, PostBackfillResponse } from '@api/app'

export const BreakdownRouter = Router()
    // Rebuilds the daily breakdown from raw visit and like records.
    .post<PostBackfillRequest, PostBackfillResponse>(
        '/backfill',
        AuthMiddleware.requireAdmin,
        async (_req, res) => {
            const data = await BreakdownService.backfill()
            Server.ApiResponder.ok(res, data)
        },
    )
