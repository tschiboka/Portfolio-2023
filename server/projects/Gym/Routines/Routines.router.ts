import { Server, ApiMessage } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { RoutinesService } from './Routines.service'
import { UsersAuth } from '../../../App/Users'
import { AuthMiddleware } from '../../../App/Auth'
import type {
    DeleteGymRoutineRequest,
    DeleteGymRoutineResponse,
    GetGymUserRoutinesRequest,
    GetGymUserRoutinesResponse,
    PatchGymRoutineRequest,
    PatchGymRoutineResponse,
    PostGymRoutineRequest,
    PostGymRoutineResponse,
} from '@api/projects'

export const RoutinesRouter = Router()
    // The user's own routines plus any system ones.
    .get<GetGymUserRoutinesRequest, GetGymUserRoutinesResponse>(
        '/',
        [AuthMiddleware.authenticate],
        async (req, res) => {
            const user = await UsersAuth.user.getCurrent(req)
            const routines = await RoutinesService.listVisibleTo(user)
            Server.ApiResponder.ok(res, { routines })
        },
    )
    .post<PostGymRoutineRequest, PostGymRoutineResponse>(
        '/',
        [AuthMiddleware.authenticate],
        async (req, res) => {
            const user = await UsersAuth.user.getCurrent(req)
            const routine = await RoutinesService.create(req.body, user)
            Server.ApiResponder.created(res, routine)
        },
    )
    .patch<PatchGymRoutineRequest, PatchGymRoutineResponse>(
        '/:id',
        [AuthMiddleware.authenticate],
        async (req, res) => {
            const user = await UsersAuth.user.getCurrent(req)
            const routine = await RoutinesService.update(req.params.id, req.body, user)
            Server.ApiResponder.ok(res, routine)
        },
    )
    .delete<DeleteGymRoutineRequest, DeleteGymRoutineResponse>(
        '/:id',
        [AuthMiddleware.authenticate],
        async (req, res) => {
            const user = await UsersAuth.user.getCurrent(req)
            await RoutinesService.remove(req.params.id, user)
            Server.ApiResponder.ok(res, { message: ApiMessage.deleted('routine') })
        },
    )
