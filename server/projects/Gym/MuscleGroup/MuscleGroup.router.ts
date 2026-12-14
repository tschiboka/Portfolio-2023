import express from 'express'
import { Server } from '@common-utils'
import { MuscleGroupOptions } from './MuscleGroup.options'
import type { GetMuscleGroupOptionsRes, GetMuscleGroupReq } from './MuscleGroup.types'

export const MuscleGroupRouter = express
    .Router()
    .get('/', (_: GetMuscleGroupReq, res: GetMuscleGroupOptionsRes) =>
        Server.ApiResponder.ok(res, { muscleGroups: MuscleGroupOptions }),
    )
