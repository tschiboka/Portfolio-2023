import type { ObjectId } from 'mongodb'
import type { Document } from 'mongoose'
import type {
    DifficultyLevel,
    EquipmentResource,
    ExerciseType,
    GymExerciseResource,
    GymExerciseSource,
    MuscleGroupResource,
} from '@api/projects'
import type { Nullable, WithoutId } from '@common-utils'

/** Mongoose document shape for a gym exercise. */
export type IGymExercise = Document & {
    name: string
    type: ExerciseType
    difficulty?: DifficultyLevel
    description?: string
    primaryMuscleGroups: MuscleGroupResource[]
    secondaryMuscleGroups?: MuscleGroupResource[]
    unilateral?: boolean
    equipment?: EquipmentResource[]
    instructions?: string
    notes?: string
    image?: string
    video?: string
    url?: string
    source: GymExerciseSource
    ownerId?: ObjectId
}

/** The subset of an exercise a permission check relies on. */
export type ExerciseOwnership = {
    source: GymExerciseSource
    ownerId?: Nullable<{ toString: () => string }>
}

/** The exercise shape submitted for validation: no `_id`, source/owner inferred server-side. */
export type ExerciseValidationInput = WithoutId<GymExerciseResource> & {
    source: GymExerciseSource
}
