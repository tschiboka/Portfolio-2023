import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { LikeService } from './Like.service'
import type { GetLikeRequest, GetLikeResponse, PostLikeRequest, PostLikeResponse } from '@api/app'

export const LikeRouter = Router()
    // A per-path count when `path` is given, otherwise the grouped summary.
    .get<GetLikeRequest, GetLikeResponse>('/', async (req, res) => {
        const data = req.query?.path
            ? await LikeService.countByPath(req.query.path)
            : await LikeService.summary()
        Server.ApiResponder.ok(res, data)
    })
    .post<PostLikeRequest, PostLikeResponse>('/', async (req, res) => {
        const data = await LikeService.create(req.body)
        Server.ApiResponder.created(res, data)
    })
