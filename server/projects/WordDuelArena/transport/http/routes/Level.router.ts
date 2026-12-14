import express from 'express'
import { LevelController } from '../handlers'
import { AuthMiddleware } from '../../../../../App/Auth'

export const LevelRouter = express
    .Router()
    .get('/name', LevelController.ListLevels)
    .get('/name/:name', LevelController.GetLevel)
    .post('/', [AuthMiddleware.authenticate], LevelController.UpsertLevel)
