import express from 'express'
import { WordController } from '../handlers'
import { AuthMiddleware } from '../../../../../App/Auth'

export const WordRouter = express
    .Router()
    .get('/list', [AuthMiddleware.authenticate], WordController.GetWordList)
    .get('/anagrams', [AuthMiddleware.authenticate], WordController.GetAnagramMap)
    .get('/frequencies', [AuthMiddleware.authenticate], WordController.GetFrequencies)
