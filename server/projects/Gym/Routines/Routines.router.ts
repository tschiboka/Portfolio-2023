import express from 'express'
import { Server, ApiMessage } from '@common-utils'
import { RoutinesService } from './Routines.service'
import { UsersAuth } from '../../../App/Users'
import { AuthMiddleware } from '../../../App/Auth'
import type {
    DeleteRoutineReq,
    DeleteRoutineRes,
    GetRoutineReq,
    GetRoutinesRes,
    PatchRoutineReq,
    PatchRoutineRes,
    PostRoutineReq,
    PostRoutineRes,
} from './Routines.types'

export const RoutinesRouter = express
    .Router()
    // The user's own routines plus any system ones.
    .get('/', [AuthMiddleware.authenticate], async (req: GetRoutineReq, res: GetRoutinesRes) => {
        const user = await UsersAuth.user.getCurrent(req)
        const routines = await RoutinesService.listVisibleTo(user)
        Server.ApiResponder.ok(res, { routines })
    })
    .post('/', [AuthMiddleware.authenticate], async (req: PostRoutineReq, res: PostRoutineRes) => {
        const user = await UsersAuth.user.getCurrent(req)
        const routine = await RoutinesService.create(req.body, user)
        Server.ApiResponder.created(res, routine)
    })
    .patch(
        '/:id',
        [AuthMiddleware.authenticate],
        async (req: PatchRoutineReq, res: PatchRoutineRes) => {
            const user = await UsersAuth.user.getCurrent(req)
            const routine = await RoutinesService.update(req.params.id, req.body, user)
            Server.ApiResponder.ok(res, routine)
        },
    )
    .delete(
        '/:id',
        [AuthMiddleware.authenticate],
        async (req: DeleteRoutineReq, res: DeleteRoutineRes) => {
            const user = await UsersAuth.user.getCurrent(req)
            await RoutinesService.remove(req.params.id, user)
            Server.ApiResponder.ok(res, { message: ApiMessage.deleted('routine') })
        },
    )
