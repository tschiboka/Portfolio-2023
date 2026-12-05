import { describe, expect, it } from 'vitest'
import { ApiMessage, HttpStatus } from '@common-utils'
import { TestMocks } from '@common-mocks'
import { ActivityTestUtils } from './Activity.spec.utils'
import { UsersAuth } from '../../Users'
import { ServerTest } from '../../../tests/ServerTest'

const { Seed, app } = ActivityTestUtils

describe('ActivityRouter', () => {
    it('should refuse a request that carries no token', async () => {
        const { status, body } = await ServerTest.Serve.request(app(), '/api/activity/admin')

        expect(status).toBe(HttpStatus.UNAUTHORIZED)
        expect(body).toEqual({ message: ApiMessage.missingToken() })
    })

    it('should refuse a signed-in user who is not an admin', async () => {
        const token = UsersAuth.token.generate({ id: TestMocks.userId, isAdmin: false })
        const { status, body } = await ServerTest.Serve.request(
            app(),
            '/api/activity/admin',
            'GET',
            { 'x-auth-token': token },
        )

        expect(status).toBe(HttpStatus.FORBIDDEN)
        expect(body).toEqual({ message: ApiMessage.forbidden() })
    })

    it('should answer the feed to an admin', async () => {
        await Seed.visit()
        const token = UsersAuth.token.generate({ id: TestMocks.userId, isAdmin: true })

        const { status, body } = await ServerTest.Serve.request(
            app(),
            '/api/activity/admin',
            'GET',
            { 'x-auth-token': token },
        )

        expect(status).toBe(HttpStatus.OK)
        expect(body).toMatchObject({ meta: { totalItems: 1 }, context: { visits: 1 } })
    })
})
