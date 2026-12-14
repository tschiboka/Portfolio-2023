import { DateTime } from '@common-utils'
import { TestMocks } from '@common-mocks'
import { SettingsRouter } from '../Settings.router'
import { UsersAuth } from '../../Users'
import { App } from '../../App'
import { AppMiddleware } from '../../App.middleware'
import type { Application } from 'express'

/** The app `server/index.ts` builds — router first, error handler after — with only this router. */
const createApp = (): Application => {
    const application = App.create()
    application.use('/api/settings', SettingsRouter)
    application.use(AppMiddleware.error)

    return application
}

/** A session token minted the way `login` mints one, carrying whatever role a case needs. */
const buildToken = (isAdmin: boolean) =>
    UsersAuth.token.generate({ id: TestMocks.userId, isAdmin }, DateTime.Units.Ms.fromHour(1))

export const SettingsTestUtils = { createApp, buildToken }
