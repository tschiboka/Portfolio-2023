import express from 'express'
import { Server } from '@common-utils'
import { SandboxService } from './Sandbox.service'
import type { GetSandboxReq, GetSandboxRes } from './Sandbox.types'

export const SandboxRouter = express
    .Router()
    // One case per answer the client's interceptor can classify, plus a socket the server cuts.
    .get('/:case', (req: GetSandboxReq, res: GetSandboxRes) => {
        if (req.params.case === 'network') {
            req.socket.destroy()
            return
        }

        Server.ApiResponder.ok(res, SandboxService.answer(req.params.case))
    })
