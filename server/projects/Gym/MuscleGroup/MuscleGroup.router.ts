import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { MuscleGroupOptions } from './MuscleGroup.options'
import type {
    GetGymMuscleGroupOptionsRequest,
    GetGymMuscleGroupOptionsResponse,
} from '@api/projects'

export const MuscleGroupRouter = Router().get<
    GetGymMuscleGroupOptionsRequest,
    GetGymMuscleGroupOptionsResponse
>('/', (_, res) => Server.ApiResponder.ok(res, { muscleGroups: MuscleGroupOptions }))
