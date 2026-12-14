import express from 'express'
import { Server } from '@common-utils'
import { ActivityService } from './Activity.service'
import { AuthMiddleware } from '../Auth'
import type { GetActivityFeedReq, GetActivityFeedRes } from './Activity.types'

export const ActivityRouter = express
    .Router()
    // The paginated, filterable cross-collection feed.
    .get(
        '/admin',
        [AuthMiddleware.authenticate, AuthMiddleware.authorise],
        async (req: GetActivityFeedReq, res: GetActivityFeedRes) => {
            const data = await ActivityService.feed(req.query)
            Server.ApiResponder.ok(res, data)
        },
    )
