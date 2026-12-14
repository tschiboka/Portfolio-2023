import express from 'express'
import { Server } from '@common-utils'
import { VisitService } from './Visit.service'
import type { GetVisitReq, GetVisitRes, PostVisitReq, PostVisitRes } from './Visit.types'

export const VisitRouter = express
    .Router()
    // A per-path count when `path` is given, otherwise the grouped summary.
    .get('/', async (req: GetVisitReq, res: GetVisitRes) => {
        const data = req.query.path
            ? await VisitService.countByPath(req.query.path)
            : await VisitService.summary()
        Server.ApiResponder.ok(res, data)
    })
    // Records a visit.
    .post('/', async (req: PostVisitReq, res: PostVisitRes) => {
        const data = await VisitService.create(req.body)
        Server.ApiResponder.created(res, data)
    })
