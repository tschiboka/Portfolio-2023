import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import type { GetHealthRequest, GetHealthResponse } from '@api/app'

export const ServiceHealthRouter = Router()
    // The probe uptime monitors read `success` from.
    .get<GetHealthRequest, GetHealthResponse>('/', (_req, res) =>
        Server.ApiResponder.ok(res, { success: true }),
    )
