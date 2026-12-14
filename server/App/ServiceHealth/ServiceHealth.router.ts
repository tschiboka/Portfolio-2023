import express from 'express'
import { Server } from '@common-utils'
import type { ServiceHealthRes } from './ServiceHealth.types'

export const ServiceHealthRouter = express
    .Router()
    // The probe uptime monitors read `success` from.
    .get('/', (_req, res: ServiceHealthRes) => Server.ApiResponder.ok(res, { success: true }))
