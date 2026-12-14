import { beforeEach, describe, expect, it } from 'vitest'
import { Server } from '@common-utils'
import { UsersMocks } from './Users.mocks'
import { UsersTestUtils } from './Users.spec.utils'
import { UsersService } from '../Users.service'
import { TokenModel } from '../../Token'
import { UsersModel } from '../../Users'
import { ServerTest } from '../../../tests/ServerTest'

describe('UsersService', () => {
    beforeEach(() => ServerTest.Set.settings())

    describe('register', () => {
        it('should store a registration token and send the confirmation email', async () => {
            const sendEmail = ServerTest.Set.emailAccepted()

            await UsersService.register(UsersMocks.registration.build())

            const tokens = await TokenModel.find()
            expect(tokens).toHaveLength(1)
            expect(sendEmail).toHaveBeenCalledWith(
                UsersMocks.registration.build().email,
                tokens[0].token,
            )
        })

        it('should reject a user name that is already taken', async () => {
            await ServerTest.Set.user({ email: 'spare@example.com' })
            await ServerTest.Expect.refused(
                UsersService.register(UsersMocks.registration.build()),
                Server.HttpStatus.CONFLICT,
            )
        })

        it('should reject an email that is already taken', async () => {
            await ServerTest.Set.user({ userName: 'spare-user' })
            await ServerTest.Expect.refused(
                UsersService.register(UsersMocks.registration.build()),
                Server.HttpStatus.CONFLICT,
            )
        })

        it('should reject a registration past the user cap', async () => {
            await ServerTest.Set.user()
            await ServerTest.Set.user({ userName: 'spare-user', email: 'spare@example.com' })

            await ServerTest.Expect.refused(
                UsersService.register(UsersMocks.newcomer.build()),
                Server.HttpStatus.FORBIDDEN,
            )
        })

        it('should reject an invalid payload before writing anything', async () => {
            await ServerTest.Expect.refused(
                UsersService.register(UsersMocks.invalidEmail.build()),
                Server.HttpStatus.BAD_REQUEST,
            )

            expect(await TokenModel.countDocuments()).toBe(0)
        })
    })

    describe('confirm', () => {
        it('should create an active, verified user and remove the token', async () => {
            const token = await UsersTestUtils.buildStoredToken(
                UsersMocks.registrationToken.build(),
            )
            const result = await UsersService.confirm({ token })
            const user = await UsersModel.findOne({
                email: UsersMocks.registrationToken.build().email,
            })

            expect(result.token.token).toBe(token)
            expect(user?.active).toBe(true)
            expect(user?.verified).toBe(true)
            expect(await TokenModel.countDocuments({ token })).toBe(0)
        })

        it('should answer 404 for a token it has already consumed', async () => {
            const token = await UsersTestUtils.buildStoredToken(
                UsersMocks.registrationToken.build(),
            )

            await UsersService.confirm({ token })
            await ServerTest.Expect.refused(
                UsersService.confirm({ token }),
                Server.HttpStatus.NOT_FOUND,
            )
        })

        it('should let exactly one of two concurrent calls through', async () => {
            const token = await UsersTestUtils.buildStoredToken(
                UsersMocks.registrationToken.build(),
            )

            const outcomes = await Promise.allSettled([
                UsersService.confirm({ token }),
                UsersService.confirm({ token }),
            ])

            expect(outcomes.map((outcome) => outcome.status).sort()).toEqual([
                'fulfilled',
                'rejected',
            ])
            expect(outcomes.filter((outcome) => outcome.status === 'rejected')).toMatchObject([
                { reason: { status: Server.HttpStatus.NOT_FOUND } },
            ])
            expect(await UsersModel.countDocuments()).toBe(1)
        })

        it('should answer 409 when the confirmed user name is already taken', async () => {
            await ServerTest.Set.user({ email: 'spare@example.com' })
            const token = await UsersTestUtils.buildStoredToken(
                UsersMocks.registrationToken.build(),
            )

            await ServerTest.Expect.refused(
                UsersService.confirm({ token }),
                Server.HttpStatus.CONFLICT,
            )
            expect(await UsersModel.countDocuments()).toBe(1)
        })

        it('should answer a client error for a tampered token', async () => {
            const token = await UsersTestUtils.buildStoredToken(
                UsersMocks.registrationToken.build(),
            )

            await ServerTest.Expect.refused(
                UsersService.confirm({ token: token.slice(0, -1) }),
                Server.HttpStatus.NOT_FOUND,
            )
        })

        it('should answer a client error for an expired token', async () => {
            const token = await UsersTestUtils.buildExpiredToken(
                UsersMocks.registrationToken.build(),
            )
            await ServerTest.Expect.refused(
                UsersService.confirm({ token }),
                Server.HttpStatus.BAD_REQUEST,
            )
        })
    })
})
