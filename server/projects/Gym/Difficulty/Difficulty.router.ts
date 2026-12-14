import express from 'express'
import { Server } from '@common-utils'
import { DifficultyOptions } from './Difficulty.options'
import type { GetDifficultyReq, GetDifficultyOptionsRes } from './Difficulty.types'

export const DifficultyRouter = express
    .Router()
    .get('/', (_: GetDifficultyReq, res: GetDifficultyOptionsRes) =>
        Server.ApiResponder.ok(res, { difficulties: DifficultyOptions }),
    )
