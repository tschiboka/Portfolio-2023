import express from 'express'
import { Server } from '@common-utils'
import { MessageService } from './Message.service'
import type { PostMessageReq, PostMessageRes } from './Message.types'

export const MessageRouter = express
    .Router()
    // Validates, persists, then notifies the owner.
    .post('/', async (req: PostMessageReq, res: PostMessageRes) => {
        const data = await MessageService.create(req.body)
        Server.ApiResponder.created(res, data)
    })
