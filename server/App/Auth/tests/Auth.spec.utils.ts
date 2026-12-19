import express from 'express'
import { TestMocks } from '@common-mocks'
import { AuthMiddleware } from '../Auth.middleware'
import { UsersAuth } from '../../Users'
import { App } from '../../App'
import { AppMiddleware } from '../../App.middleware'
import type { Application, Request, Response } from 'express'

/**
 * An app wired the way `server/index.ts` wires it — router first, error handler after — with a
 * guarded route and an admin one. The contract validator is off: neither route is in the API.
 */
const createApp = (): Application => {
    const application = App.create({ contract: false })
    application.use(
        express
            .Router()
            .get('/guarded', [AuthMiddleware.authenticate], (_req: Request, res: Response) =>
                res.json({ ok: true }),
            ),
    )
    application.use(
        express
            .Router()
            .get(
                '/admin',
                [AuthMiddleware.authenticate, AuthMiddleware.authorise],
                (_req: Request, res: Response) => res.json({ ok: true }),
            ),
    )
    application.use(AppMiddleware.error)

    return application
}

/** A session token minted the way `login` mints one, carrying whatever lifetime a case needs. */
const buildSessionToken = (expiresInMs: number, isAdmin = false) =>
    UsersAuth.token.generate({ id: TestMocks.userId, isAdmin }, expiresInMs)

export const AuthTestUtils = { createApp, buildSessionToken }
