import express from 'express'
import { Server, isEmpty } from '@common-utils'
import { LogService } from './Log.service'
import { AuthMiddleware } from '../Auth'
import type { DeleteLogReq, DeleteLogRes, GetLogReq, GetLogRes } from './Log.types'

export const LogRouter = express
    .Router()
    // The full table, or a paginated and sorted page.
    .get(
        '/',
        [AuthMiddleware.authenticate, AuthMiddleware.authorise],
        async (req: GetLogReq, res: GetLogRes) => {
            const data = isEmpty(req.query)
                ? await LogService.table()
                : await LogService.paged(req.query)
            Server.ApiResponder.ok(res, data)
        },
    )
    // Deletes a comma-separated batch of logs.
    .delete(
        '/:ids',
        [AuthMiddleware.authenticate, AuthMiddleware.authorise],
        async (req: DeleteLogReq, res: DeleteLogRes) => {
            const ids = req.params.ids.split(',')
            const data = await LogService.remove(ids)
            Server.ApiResponder.ok(res, data)
        },
    )
