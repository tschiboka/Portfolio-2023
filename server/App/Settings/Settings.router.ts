import express from 'express'
import { Server } from '@common-utils'
import { SettingsService } from './Settings.service'
import { AuthMiddleware } from '../Auth'
import type {
    GetSettingsReq,
    GetSettingsRes,
    PostSettingsReq,
    PostSettingsRes,
} from './Settings.types'

export const SettingsRouter = express
    .Router()
    // The current settings.
    .get('/', async (req: GetSettingsReq, res: GetSettingsRes) => {
        const settings = await SettingsService.get()
        Server.ApiResponder.ok(res, { settings })
    })
    // Creates or updates them.
    .post(
        '/',
        [AuthMiddleware.authenticate, AuthMiddleware.authorise],
        async (req: PostSettingsReq, res: PostSettingsRes) => {
            const settings = await SettingsService.create(req.body)
            Server.ApiResponder.created(res, { settings })
        },
    )
