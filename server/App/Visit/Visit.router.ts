import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { VisitService } from './Visit.service'
import type {
    GetVisitRequest,
    GetVisitResponse,
    PostVisitRequest,
    PostVisitResponse,
} from '@api/app'

export const VisitRouter = Router()
    .get<GetVisitRequest, GetVisitResponse>('/', async (req, res) => {
        const data = req.query?.path
            ? await VisitService.countByPath(req.query.path)
            : await VisitService.summary()
        Server.ApiResponder.ok(res, data)
    })
    .post<PostVisitRequest, PostVisitResponse>('/', async (req, res) => {
        const data = await VisitService.create(req.body)
        Server.ApiResponder.created(res, data)
    })
