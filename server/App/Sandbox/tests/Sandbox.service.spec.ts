import { describe, expect, it } from 'vitest'
import { Server, ApiMessage } from '@common-utils'
import { SandboxTestUtils } from './Sandbox.spec.utils'
import { SandboxService } from '../Sandbox.service'
import { ServerTest } from '../../../tests/ServerTest'

const { getAnswer } = SandboxTestUtils

describe('SandboxService', () => {
    describe('The refusals it answers', () => {
        it.each([
            ['bad-request', Server.HttpStatus.BAD_REQUEST],
            ['invalid-request', Server.HttpStatus.BAD_REQUEST],
            ['forbidden', Server.HttpStatus.FORBIDDEN],
            ['unauthorized', Server.HttpStatus.UNAUTHORIZED],
            ['server', Server.HttpStatus.INTERNAL_SERVER_ERROR],
        ] as const)('should refuse %s with its own status', async (sandboxCase, status) =>
            ServerTest.Expect.refused(getAnswer(sandboxCase), status),
        )

        it('should title the bad request', async () =>
            await expect(getAnswer('bad-request')).rejects.toMatchObject({
                message: ApiMessage.badRequest('The request was refused'),
                context: { title: ApiMessage.invalidRequest() },
            }))

        it('should carry the body the invalid-request case describes', async () =>
            await expect(getAnswer('invalid-request')).rejects.toMatchObject({
                message: 'request/body/email must be a string',
                context: {
                    title: ApiMessage.invalidRequest(),
                    detail: 'The request body carried a field the schema could not accept.',
                    data: { errors: [{ path: 'email', message: 'must be a string' }] },
                },
            }))

        it('should carry the reason a token was refused', async () =>
            await expect(getAnswer('unauthorized')).rejects.toMatchObject({
                message: ApiMessage.missingToken(),
                context: { title: 'The sandbox says no', data: { case: 'unauthorized' } },
            }))

        it('should carry the title and detail the server case describes', async () =>
            await expect(getAnswer('server')).rejects.toMatchObject({
                message: ApiMessage.failed('read the sandbox answer'),
                context: { title: 'The sandbox refused', data: { case: 'server' } },
            }))
    })

    describe('Any other case', () =>
        it('should answer as a success, naming the case it was asked for', () =>
            expect(SandboxService.answer('anything-else')).toEqual({
                case: 'anything-else',
                answered: true,
            })))
})
