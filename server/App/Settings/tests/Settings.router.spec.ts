import { describe, expect, it } from 'vitest'
import { Server, ApiMessage } from '@common-utils'
import { SettingsMocks } from './Settings.mocks'
import { SettingsTestUtils } from './Settings.spec.utils'
import { ServerTest } from '../../../tests/ServerTest'

const { createApp, buildToken } = SettingsTestUtils

describe('SettingsRouter', () => {
    it('should answer the settings to anyone', async () => {
        const settings = await ServerTest.Set.settings()

        const { status, body } = await ServerTest.Serve.request(createApp(), '/api/settings')

        expect(status).toBe(Server.HttpStatus.OK)
        expect(body).toMatchObject({
            settings: { enableUserRegistration: settings.enableUserRegistration },
        })
    })

    it('should refuse a write that carries no token', async () => {
        const { status, body } = await ServerTest.Serve.request(
            createApp(),
            '/api/settings',
            'POST',
            {},
            SettingsMocks.valid.build(),
        )

        expect(status).toBe(Server.HttpStatus.UNAUTHORIZED)
        expect(body).toMatchObject({
            message: ApiMessage.missingToken(),
            data: { reason: 'missing' },
        })
    })

    it('should refuse a write from a signed-in reader who is not an admin', async () => {
        const { status, body } = await ServerTest.Serve.request(
            createApp(),
            '/api/settings',
            'POST',
            { 'x-auth-token': buildToken(false) },
            SettingsMocks.valid.build(),
        )

        expect(status).toBe(Server.HttpStatus.FORBIDDEN)
        expect(body).toEqual({ message: ApiMessage.forbidden() })
    })
})
