import express from 'express'
import { Server } from '@common-utils'
import { LikeService } from './Like.service'
import type { GetLikeReq, GetLikeRes, PostLikeReq, PostLikeRes } from './Like.types'

export const LikeRouter = express
    .Router()
    // A per-path count when `path` is given, otherwise the grouped summary.
    .get('/', async (req: GetLikeReq, res: GetLikeRes) => {
        const data = req.query.path
            ? await LikeService.countByPath(req.query.path)
            : await LikeService.summary()
        Server.ApiResponder.ok(res, data)
    })
    // Records a like.
    .post('/', async (req: PostLikeReq, res: PostLikeRes) => {
        const data = await LikeService.create(req.body)
        Server.ApiResponder.created(res, data)
    })
