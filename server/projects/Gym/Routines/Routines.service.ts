import mongoose from 'mongoose'
import { Transformer, Server, isValidObjectId } from '@common-utils'
import { RoutinesRepository } from './Routines.repository'
import { RoutinesPermissions } from './Routines.permissions'
import { RoutinesSchema } from './Routines.schema'
import type {
    GymRoutineResource,
    PatchGymRoutinePayload,
    PostGymRoutinePayload,
} from '@api/projects'
import type { CurrentUser } from '@common-utils/Server/Permissions'
import type { RoutineValidationInput } from './Routines.types'

/** Business logic for routines - persistence via the repository, authorisation via permissions. */
export const RoutinesService = {
    /** Lists the requesting user's own routines plus any system routines. */
    listVisibleTo: async (user: CurrentUser): Promise<GymRoutineResource[]> => {
        const routines = await RoutinesRepository.findVisibleTo(user._id)
        return routines.map(Transformer.Api.toApiResource<GymRoutineResource>)
    },
    /** Creates a user-owned routine from validated input. */
    create: async (
        input: PostGymRoutinePayload,
        user: CurrentUser,
    ): Promise<GymRoutineResource> => {
        const result = RoutinesSchema.validate({
            ...input,
            source: 'user',
            ownerId: user._id.toString(),
        })
        if (result.error) throw Server.ApiResponder.badRequest(result.error)
        const { value } = result

        const routine = RoutinesRepository.create({
            ...value,
            ownerId: new mongoose.Types.ObjectId(String(value.ownerId)),
            entries: value.entries.map(({ exerciseId, order }) => ({
                exerciseId: new mongoose.Types.ObjectId(exerciseId),
                order,
            })),
        })
        await RoutinesRepository.save(routine)

        return Transformer.Api.toApiResource<GymRoutineResource>(routine)
    },
    /** Updates a routine the user is allowed to modify. */
    update: async (
        id: string,
        patch: PatchGymRoutinePayload,
        user: CurrentUser,
    ): Promise<GymRoutineResource> => {
        if (!isValidObjectId(id)) throw Server.ApiResponder.invalidId('routine')

        const routine = await RoutinesRepository.findById(id)
        if (!routine) throw Server.ApiResponder.notFound('routine')
        RoutinesPermissions.requireUserCanModify(routine, user)

        const { error } = RoutinesSchema.validate({
            ...(routine.toObject() as RoutineValidationInput),
            ...patch,
        })
        if (error) throw Server.ApiResponder.badRequest(error)

        routine.set(patch)
        await RoutinesRepository.save(routine)

        return Transformer.Api.toApiResource<GymRoutineResource>(routine)
    },
    /** Deletes a routine the user is allowed to modify. */
    remove: async (id: string, user: CurrentUser): Promise<void> => {
        if (!isValidObjectId(id)) throw Server.ApiResponder.invalidId('routine')

        const routine = await RoutinesRepository.findById(id)
        if (!routine) throw Server.ApiResponder.notFound('routine')

        RoutinesPermissions.requireUserCanModify(routine, user)
        await RoutinesRepository.delete(routine)
    },
}
