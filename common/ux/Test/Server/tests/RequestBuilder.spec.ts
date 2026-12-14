import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Server, ApiMessage, Functions } from '@common-utils'
import { TestMocks } from '@common-mocks'
import { RequestBuilderMocks } from './RequestBuilder.mocks'
import { RequestBuilderTestUtils } from './RequestBuilder.spec.utils'
import { RequestBuilder, HttpMethods } from '..'

const { path, payload, answered, otherPayload, otherAnswered } = RequestBuilderMocks
const { run, post } = RequestBuilderTestUtils

describe('RequestBuilder', () => {
    beforeEach(() => vi.spyOn(console, 'error').mockImplementation(Functions.noop))
    afterEach(() => vi.restoreAllMocks())

    describe('build', () => {
        it('should answer the declared response', async () => {
            const result = await run(post())

            expect(result?.response?.status).toBe(Server.HttpStatus.OK)
            expect(await result?.response?.json()).toEqual(answered.build())
        })

        it('should answer a plain response object', async () => {
            const result = await run(post({ response: answered.build() }))
            expect(await result?.response?.json()).toEqual(answered.build())
        })

        it('should honour the declared status', async () => {
            const result = await run(post({ status: Server.HttpStatus.CREATED }))
            expect(result?.response?.status).toBe(Server.HttpStatus.CREATED)
        })
    })

    describe('request', () => {
        it('should answer when the body sent is the body required', async () => {
            const result = await run(post({ request: payload }), payload.build())
            expect(result?.response?.status).toBe(Server.HttpStatus.OK)
        })

        it('should answer 400 when the body carries an unexpected field', async () => {
            const body = { ...payload.build(), unexpectedField: TestMocks.otherUserId }
            const result = await run(post({ request: payload }), body)

            expect(result?.response?.status).toBe(Server.HttpStatus.BAD_REQUEST)
            expect(await result?.response?.json()).toEqual({
                message: ApiMessage.invalid('request body'),
            })
        })

        it('should answer 400 when the body is missing a field', async () => {
            const result = await run(post({ request: payload }), otherPayload.build())
            expect(result?.response?.status).toBe(Server.HttpStatus.BAD_REQUEST)
        })

        it('should answer any body when no request is declared', async () => {
            const result = await run(post(), otherPayload.build())
            expect(result?.response?.status).toBe(Server.HttpStatus.OK)
        })

        it('should report both bodies when the body does not match', async () => {
            const reported = vi.spyOn(console, 'error')
            await run(post({ request: payload }), otherPayload.build())

            expect(reported).toHaveBeenCalledTimes(1)
            expect(reported.mock.calls[0][0]).toContain('request body rejected')
        })
    })

    describe('error', () => {
        it('should fail the call at the transport', async () => {
            const result = await run(post({ error: new Error('network down') }))

            expect(result?.response?.ok).toBe(false)
            expect(result?.response?.status).toBe(0)
        })

        it('should outrank a declared request', async () => {
            const result = await run(
                post({ error: new Error('network down'), request: payload }),
                otherPayload.build(),
            )

            expect(result?.response?.ok).toBe(false)
        })
    })

    describe('once', () =>
        it('should answer the first call only', async () => {
            const handler = post({ once: true })

            expect((await run(handler))?.response?.status).toBe(Server.HttpStatus.OK)
            expect(await run(handler)).toBeNull()
        }))

    describe('callCount', () =>
        it('should count every call that reached it', async () => {
            const builder = RequestBuilder({ path, method: HttpMethods.POST, response: answered })
            const handler = builder.build()

            await run(handler)
            await run(handler)

            expect(builder.callCount()).toBe(2)
        }))

    describe('hold', () =>
        it('should withhold the answer until released', async () => {
            const held = RequestBuilder({
                path,
                method: HttpMethods.POST,
                response: answered,
                hold: true,
            })
            const pending = run(held.build())

            expect(await Promise.race([pending, Promise.resolve('still pending')])).toBe(
                'still pending',
            )

            held.release()

            expect((await pending)?.response?.status).toBe(Server.HttpStatus.OK)
        }))

    describe('updateResponse', () => {
        it('should answer the modified response', async () => {
            const modified = RequestBuilder({ path, method: HttpMethods.POST, response: answered })
                .updateResponse((builder) => builder.modify(otherAnswered.build()))
                .build()

            expect(await (await run(modified))?.response?.json()).toEqual(otherAnswered.build())
        })

        it('should leave the original answering its own response', async () => {
            const original = RequestBuilder({
                path,
                method: HttpMethods.POST,
                response: answered,
            })
            original.updateResponse((builder) => builder.modify(otherAnswered.build()))

            expect(await (await run(original.build()))?.response?.json()).toEqual(answered.build())
        })
    })

    describe('reject', () => {
        it('should answer the given status with the given response', async () => {
            const rejected = RequestBuilder({ path, method: HttpMethods.POST, response: answered })
                .reject(Server.HttpStatus.BAD_REQUEST, otherAnswered)
                .build()

            const result = await run(rejected)

            expect(result?.response?.status).toBe(Server.HttpStatus.BAD_REQUEST)
            expect(await result?.response?.json()).toEqual(otherAnswered.build())
        })

        it('should leave the original answering its own response', async () => {
            const original = RequestBuilder({
                path,
                method: HttpMethods.POST,
                response: answered,
            })
            original.reject(Server.HttpStatus.BAD_REQUEST, otherAnswered)

            const result = await run(original.build())

            expect(result?.response?.status).toBe(Server.HttpStatus.OK)
            expect(await result?.response?.json()).toEqual(answered.build())
        })
    })
})
