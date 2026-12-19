import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { MessageService } from './Message.service'
import type { PostMessageRequest, PostMessageResponse } from '@api/app'

export const MessageRouter = Router().post<PostMessageRequest, PostMessageResponse>(
    '/',
    async (req, res) => {
        const data = await MessageService.create(req.body)
        Server.ApiResponder.created(res, data)
    },
)
