import { describe, expect, it } from 'vitest'
import { Server, ApiMessage, DateTime } from '@common-utils'
import { AuthTestUtils } from './Auth.spec.utils'
import { ServerTest } from '../../../tests/ServerTest'

const { createApp, buildSessionToken } = AuthTestUtils

describe('AuthMiddleware', () => {
    it('should refuse a request that carries no token', async () => {
        const { status, body } = await ServerTest.Serve.request(createApp(), '/guarded')

        expect(status).toBe(Server.HttpStatus.UNAUTHORIZED)
        expect(body).toMatchObject({
            message: ApiMessage.missingToken(),
            data: { reason: 'missing' },
        })
    })

    it('should refuse a token it cannot verify', async () => {
        const { status, body } = await ServerTest.Serve.request(createApp(), '/guarded', 'GET', {
            'x-auth-token': 'not-a-token',
        })

        expect(status).toBe(Server.HttpStatus.UNAUTHORIZED)
        expect(body).toMatchObject({
            message: ApiMessage.invalid('token'),
            data: { reason: 'invalid' },
        })
    })

    it('should refuse a token whose lifetime has run out', async () => {
        const { status, body } = await ServerTest.Serve.request(createApp(), '/guarded', 'GET', {
            'x-auth-token': buildSessionToken(-DateTime.Units.Ms.fromMin(1)),
        })

        expect(status).toBe(Server.HttpStatus.UNAUTHORIZED)
        expect(body).toMatchObject({
            message: ApiMessage.expired('token'),
            data: { reason: 'expired' },
        })
    })

    it('should answer a token still inside its lifetime', async () => {
        const { status, body } = await ServerTest.Serve.request(createApp(), '/guarded', 'GET', {
            'x-auth-token': buildSessionToken(DateTime.Units.Ms.fromHour(1)),
        })

        expect(status).toBe(Server.HttpStatus.OK)
        expect(body).toEqual({ ok: true })
    })

    it('should refuse a signed-in reader who is not an admin', async () => {
        const { status, body } = await ServerTest.Serve.request(createApp(), '/admin', 'GET', {
            'x-auth-token': buildSessionToken(DateTime.Units.Ms.fromHour(1)),
        })

        expect(status).toBe(Server.HttpStatus.FORBIDDEN)
        expect(body).toEqual({ message: ApiMessage.forbidden() })
    })

    it('should answer an admin', async () => {
        const { status, body } = await ServerTest.Serve.request(createApp(), '/admin', 'GET', {
            'x-auth-token': buildSessionToken(DateTime.Units.Ms.fromHour(1), true),
        })

        expect(status).toBe(Server.HttpStatus.OK)
        expect(body).toEqual({ ok: true })
    })
})
