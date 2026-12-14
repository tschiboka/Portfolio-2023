import { describe, expect, it } from 'vitest'
import { Server, ApiMessage, DateTime } from '@common-utils'
import { TestMocks } from '@common-mocks'
import { ActivityTestUtils } from './Activity.spec.utils'
import { UsersAuth } from '../../Users'
import { ServerTest } from '../../../tests/ServerTest'

const { Seed, createApp } = ActivityTestUtils

describe('ActivityRouter', () => {
    it('should refuse a request that carries no token', async () => {
        const { status, body } = await ServerTest.Serve.request(createApp(), '/api/activity/admin')

        expect(status).toBe(Server.HttpStatus.UNAUTHORIZED)
        expect(body).toMatchObject({
            message: ApiMessage.missingToken(),
            data: { reason: 'missing' },
        })
    })

    it('should refuse a signed-in user who is not an admin', async () => {
        const token = UsersAuth.token.generate(
            { id: TestMocks.userId, isAdmin: false },
            DateTime.Units.Ms.fromHour(1),
        )
        const { status, body } = await ServerTest.Serve.request(
            createApp(),
            '/api/activity/admin',
            'GET',
            { 'x-auth-token': token },
        )

        expect(status).toBe(Server.HttpStatus.FORBIDDEN)
        expect(body).toEqual({ message: ApiMessage.forbidden() })
    })

    it('should answer the feed to an admin', async () => {
        await Seed.createVisit()
        const token = UsersAuth.token.generate(
            { id: TestMocks.userId, isAdmin: true },
            DateTime.Units.Ms.fromHour(1),
        )

        const { status, body } = await ServerTest.Serve.request(
            createApp(),
            '/api/activity/admin',
            'GET',
            { 'x-auth-token': token },
        )

        expect(status).toBe(Server.HttpStatus.OK)
        expect(body).toMatchObject({ meta: { totalItems: 1 }, context: { visits: 1 } })
    })
})
