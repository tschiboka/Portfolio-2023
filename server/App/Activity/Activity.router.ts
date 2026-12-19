import { Router } from '@common-utils/Server/Router'
import { Server } from '@common-utils'
import { ActivityService } from './Activity.service'
import { AuthMiddleware } from '../Auth'
import type { GetActivityFeedRequest, GetActivityFeedResponse } from '@api/app'

export const ActivityRouter = Router()
    // The paginated, filterable cross-collection feed.
    .get<GetActivityFeedRequest, GetActivityFeedResponse>(
        '/admin',
        AuthMiddleware.requireAdmin,
        async (req, res) => {
            const data = await ActivityService.feed(req.query ?? {})
            Server.ApiResponder.ok(res, data)
        },
    )
