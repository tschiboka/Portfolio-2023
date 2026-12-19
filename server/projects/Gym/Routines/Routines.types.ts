import type { ObjectId } from 'mongodb'
import type { Document } from 'mongoose'
import type { GymRoutineResource, GymRoutineSource } from '@api/projects'
import type { Nullable, WithoutId } from '@common-utils'

/** Mongoose document shape for a gym routine. */
export type IGymRoutine = Document & {
    name: string
    entries: {
        exerciseId: ObjectId
        order: number
    }[]
    source: 'user' | 'system'
    ownerId?: ObjectId
}

export type RoutineValidationInput = WithoutId<GymRoutineResource> & { source: GymRoutineSource }

/** The subset of a routine a permission check relies on. */
export type RoutineOwnership = {
    source: GymRoutineSource
    ownerId?: Nullable<{ toString: () => string }>
}
