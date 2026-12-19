import { Server, isEmpty } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { LogService } from './Log.service'
import { AuthMiddleware } from '../Auth'
import type { DeleteLogRequest, DeleteLogResponse, GetLogRequest, GetLogResponse } from '@api/app'

export const LogRouter = Router()
    // The full table, or a paginated and sorted page.
    .get<GetLogRequest, GetLogResponse>('/', AuthMiddleware.requireAdmin, async (req, res) => {
        const data = isEmpty(req.query)
            ? await LogService.table()
            : await LogService.paged(req.query ?? {})
        Server.ApiResponder.ok(res, data)
    })
    // Deletes a comma-separated batch of logs.
    .delete<DeleteLogRequest, DeleteLogResponse>(
        '/:ids',
        AuthMiddleware.requireAdmin,
        async (req, res) => {
            const ids = req.params.ids.split(',')
            const data = await LogService.remove(ids)
            Server.ApiResponder.ok(res, data)
        },
    )
