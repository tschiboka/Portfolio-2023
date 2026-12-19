import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { SandboxService } from './Sandbox.service'
import type { GetSandboxRequest, GetSandboxResponse } from '@api/app'

export const SandboxRouter = Router().get<GetSandboxRequest, GetSandboxResponse>(
    '/:case',
    (req, res) => {
        if (req.params.case === 'network') {
            req.socket.destroy()
            return
        }

        Server.ApiResponder.ok(res, SandboxService.answer(req.params.case))
    },
)
