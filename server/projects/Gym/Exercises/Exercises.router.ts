import express from 'express'
import { Server, ApiMessage } from '@common-utils'
import { ExercisesService } from './Exercises.service'
import { UsersAuth } from '../../../App/Users'
import { AuthMiddleware } from '../../../App/Auth'
import type {
    DeleteExerciseReq,
    DeleteExerciseRes,
    GetExerciseReq,
    GetExercisesRes,
    PatchExerciseReq,
    PatchExerciseRes,
    PostExerciseReq,
    PostExerciseRes,
} from './Exercises.types'

export const ExercisesRouter = express
    .Router()
    // Canonical exercises plus the user's own private ones.
    .get('/', [AuthMiddleware.authenticate], async (req: GetExerciseReq, res: GetExercisesRes) => {
        const user = await UsersAuth.user.getCurrent(req)
        const exercises = await ExercisesService.listVisibleTo(user)
        Server.ApiResponder.ok(res, { exercises })
    })
    .post(
        '/',
        [AuthMiddleware.authenticate, AuthMiddleware.authorise],
        async (req: PostExerciseReq, res: PostExerciseRes) => {
            const exercise = await ExercisesService.create({ ...req.body, source: 'canonical' })
            Server.ApiResponder.created(res, exercise)
        },
    )
    .patch(
        '/:id',
        [AuthMiddleware.authenticate],
        async (req: PatchExerciseReq, res: PatchExerciseRes) => {
            const user = await UsersAuth.user.getCurrent(req)
            const exercise = await ExercisesService.update(req.params.id, req.body, user)
            Server.ApiResponder.ok(res, exercise)
        },
    )
    .delete(
        '/:id',
        [AuthMiddleware.authenticate],
        async (req: DeleteExerciseReq, res: DeleteExerciseRes) => {
            const user = await UsersAuth.user.getCurrent(req)
            await ExercisesService.remove(req.params.id, user)
            Server.ApiResponder.ok(res, { message: ApiMessage.deleted('exercise') })
        },
    )
