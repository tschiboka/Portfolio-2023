import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { DifficultyOptions } from './Difficulty.options'
import type { GetGymDifficultyOptionsRequest, GetGymDifficultyOptionsResponse } from '@api/projects'

export const DifficultyRouter = Router().get<
    GetGymDifficultyOptionsRequest,
    GetGymDifficultyOptionsResponse
>('/', (_, res) => Server.ApiResponder.ok(res, { difficulties: DifficultyOptions }))
