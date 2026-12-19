import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { ScheduleAuth } from './Schedule.auth'
import { ScheduleService } from './Schedule.service'
import type { PostDailyBreakdownRequest, PostDailyBreakdownResponse } from '@api/app'

export const ScheduleRouter = Router()
    // The daily breakdown email, for cron or an admin.
    .post<PostDailyBreakdownRequest, PostDailyBreakdownResponse>(
        '/daily-breakdown',
        [ScheduleAuth.cronOrAdmin],
        async (_req, res) => {
            const data = await ScheduleService.triggerDailyBreakdown()
            Server.ApiResponder.created(res, data)
        },
    )
