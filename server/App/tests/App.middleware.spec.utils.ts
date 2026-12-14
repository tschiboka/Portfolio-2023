import express from 'express'
import { App } from '../App'
import { AppMiddleware } from '../App.middleware'

/**
 * An app wired the way `server/index.ts` wires it — router first, error handler after — whose one
 * route throws `error`.
 */
const buildAppThrowing = (error: Error) => {
    const app = App.create()
    app.use(
        express.Router().get('/boom', () => {
            throw error
        }),
    )
    app.use(AppMiddleware.error)

    return app
}

export const AppMiddlewareTestUtils = { buildAppThrowing }
