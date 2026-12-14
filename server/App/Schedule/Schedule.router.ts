import express from 'express'
import { Server } from '@common-utils'
import { ScheduleAuth } from './Schedule.auth'
import { ScheduleService } from './Schedule.service'
import type { PostDailyBreakdownReq, PostDailyBreakdownRes } from './Schedule.types'

export const ScheduleRouter = express
    .Router()
    // The daily breakdown email, for cron or an admin.
    .post(
        '/daily-breakdown',
        [ScheduleAuth.cronOrAdmin],
        async (_req: PostDailyBreakdownReq, res: PostDailyBreakdownRes) => {
            const data = await ScheduleService.triggerDailyBreakdown()
            Server.ApiResponder.created(res, data)
        },
    )
