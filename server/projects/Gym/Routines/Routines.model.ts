import mongoose from 'mongoose'
import { GymConstants } from '../Gym.constants'
import type { IGymRoutine } from './Routines.types'

export const RoutinesModel = mongoose.model<IGymRoutine>(
    'GymRoutine',
    new mongoose.Schema<IGymRoutine>({
        name: { type: String, required: true, trim: true },
        entries: {
            type: [
                {
                    exerciseId: { type: mongoose.Schema.Types.ObjectId, ref: 'GymExercise' },
                    order: { type: Number, required: true },
                },
            ],
            default: [],
        },
        source: { type: String, enum: GymConstants.routineSources, required: true },
        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
    }),
)
