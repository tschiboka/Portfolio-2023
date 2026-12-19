import mongoose from 'mongoose'
import { ExercisesConstants } from './Exercises.constants'
import { GymConstants } from '../Gym.constants'
import type { IGymExercise } from './Exercises.types'

export const ExercisesModel = mongoose.model<IGymExercise>(
    'GymExercise',
    new mongoose.Schema<IGymExercise>({
        name: { type: String, required: true, trim: true },
        type: {
            type: String,
            required: true,
            enum: GymConstants.exerciseTypes,
        },
        difficulty: { type: String, enum: GymConstants.difficultyLevels },
        description: { type: String, trim: true },
        primaryMuscleGroups: {
            type: [{ type: String, enum: ExercisesConstants.muscleGroupValues }],
            required: true,
        },
        secondaryMuscleGroups: {
            type: [{ type: String, enum: ExercisesConstants.muscleGroupValues }],
        },
        unilateral: { type: Boolean, default: false },
        equipment: {
            type: [{ type: String, enum: ExercisesConstants.equipmentValues }],
        },
        instructions: { type: String },
        notes: { type: String },
        image: { type: String },
        video: { type: String },
        url: { type: String },
        source: { type: String, enum: GymConstants.exerciseSources, required: true },
        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
    }),
)
