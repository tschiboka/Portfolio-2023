import { Server, ApiMessage } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { ExercisesService } from './Exercises.service'
import { UsersAuth } from '../../../App/Users'
import { AuthMiddleware } from '../../../App/Auth'
import type {
    DeleteGymExerciseRequest,
    DeleteGymExerciseResponse,
    GetGymExercisesRequest,
    GetGymExercisesResponse,
    PatchGymExerciseRequest,
    PatchGymExerciseResponse,
    PostGymExerciseRequest,
    PostGymExerciseResponse,
} from '@api/projects'

export const ExercisesRouter = Router()
    // Canonical exercises plus the user's own private ones.
    .get<GetGymExercisesRequest, GetGymExercisesResponse>(
        '/',
        [AuthMiddleware.authenticate],
        async (req, res) => {
            const user = await UsersAuth.user.getCurrent(req)
            const exercises = await ExercisesService.listVisibleTo(user)
            Server.ApiResponder.ok(res, { exercises })
        },
    )
    .post<PostGymExerciseRequest, PostGymExerciseResponse>(
        '/',
        AuthMiddleware.requireAdmin,
        async (req, res) => {
            const exercise = await ExercisesService.create({ ...req.body, source: 'canonical' })
            Server.ApiResponder.created(res, exercise)
        },
    )
    .patch<PatchGymExerciseRequest, PatchGymExerciseResponse>(
        '/:id',
        [AuthMiddleware.authenticate],
        async (req, res) => {
            const user = await UsersAuth.user.getCurrent(req)
            const exercise = await ExercisesService.update(req.params.id, req.body, user)
            Server.ApiResponder.ok(res, exercise)
        },
    )
    .delete<DeleteGymExerciseRequest, DeleteGymExerciseResponse>(
        '/:id',
        [AuthMiddleware.authenticate],
        async (req, res) => {
            const user = await UsersAuth.user.getCurrent(req)
            await ExercisesService.remove(req.params.id, user)
            Server.ApiResponder.ok(res, { message: ApiMessage.deleted('exercise') })
        },
    )
