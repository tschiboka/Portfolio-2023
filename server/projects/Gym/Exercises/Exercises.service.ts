import { Server, Transformer, isValidObjectId } from '@common-utils'
import { ExercisesRepository } from './Exercises.repository'
import { ExercisesPermissions } from './Exercises.permissions'
import { ExercisesSchema } from './Exercises.schema'
import type { GymExerciseResource, PatchGymExercisePayload } from '@api/projects'
import type { CurrentUser } from '@common-utils/Server/Permissions'
import type { ExerciseValidationInput } from './Exercises.types'

/** Business logic for exercises - persistence via the repository, authorisation via permissions. */
export const ExercisesService = {
    /** Lists canonical exercises plus the requesting user's own private ones. */
    listVisibleTo: async (user: CurrentUser): Promise<GymExerciseResource[]> => {
        const exercises = await ExercisesRepository.findVisibleTo(user._id)
        return exercises.map(Transformer.Api.toApiResource<GymExerciseResource>)
    },
    /** Creates a canonical exercise from validated input. */
    create: async (input: ExerciseValidationInput): Promise<GymExerciseResource> => {
        const result = ExercisesSchema.validate(input)
        if (result.error) throw Server.ApiResponder.badRequest(result.error)

        const { value } = result
        const exercise = ExercisesRepository.create({ ...value, source: 'canonical' })
        await ExercisesRepository.save(exercise)

        return Transformer.Api.toApiResource<GymExerciseResource>(exercise)
    },
    /** Updates an exercise the user is allowed to modify. */
    update: async (
        id: string,
        patch: PatchGymExercisePayload,
        user: CurrentUser,
    ): Promise<GymExerciseResource> => {
        if (!isValidObjectId(id)) throw Server.ApiResponder.invalidId('exercise')

        const exercise = await ExercisesRepository.findById(id)
        if (!exercise) throw Server.ApiResponder.notFound('exercise')
        ExercisesPermissions.requireUserCanModify(exercise, user)

        const { error } = ExercisesSchema.validate({
            ...(exercise.toObject() as ExerciseValidationInput),
            ...patch,
        })
        if (error) throw Server.ApiResponder.badRequest(error)

        exercise.set(patch)
        await ExercisesRepository.save(exercise)

        return Transformer.Api.toApiResource<GymExerciseResource>(exercise)
    },
    /** Deletes an exercise the user is allowed to modify. */
    remove: async (id: string, user: CurrentUser): Promise<void> => {
        if (!isValidObjectId(id)) throw Server.ApiResponder.invalidId('exercise')

        const exercise = await ExercisesRepository.findById(id)
        if (!exercise) throw Server.ApiResponder.notFound('exercise')

        ExercisesPermissions.requireUserCanModify(exercise, user)
        await ExercisesRepository.delete(exercise)
    },
}
