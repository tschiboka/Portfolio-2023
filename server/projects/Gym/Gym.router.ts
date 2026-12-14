import express from 'express'
import { RoutinesRouter } from './Routines'
import { ExercisesRouter } from './Exercises'
import { DifficultyRouter } from './Difficulty'
import { EquipmentRouter } from './Equipment'
import { MuscleGroupRouter } from './MuscleGroup'

export const GymRouter = express
    .Router()
    .use('/routines', RoutinesRouter)
    .use('/exercises', ExercisesRouter)
    .use('/difficulty', DifficultyRouter)
    .use('/equipment', EquipmentRouter)
    .use('/muscle-group', MuscleGroupRouter)
