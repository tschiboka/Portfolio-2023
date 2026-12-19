import { Server } from '@common-utils'
import type { CurrentUser } from '@common-utils/Server/Permissions'
import type { ExerciseOwnership } from './Exercises.types'

/** Authorisation rules for exercises. */
export const ExercisesPermissions = {
    /**
     * Throws FORBIDDEN unless the user may modify the exercise: admins may touch canonical
     * exercises; a user exercise may only be changed by its owner.
     */
    requireUserCanModify: (exercise: ExerciseOwnership, user: CurrentUser): void => {
        Server.Permissions.requireAdminManaged(exercise, user, 'canonical')
        Server.Permissions.requireOwned(exercise, user)
    },
}
