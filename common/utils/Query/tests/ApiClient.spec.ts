import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { AxiosError } from 'axios'
import { ApiClientMocks } from './ApiClient.mocks'
import { ApiClientTestUtils } from './ApiClient.spec.utils'
import { ApiClient } from '../ApiClient'
import { HttpStatus } from '../../Server/HttpStatus'

const {
    originalAdapter,
    createResponse,
    createRefusal,
    createRefusalCarrying,
    onSessionEnded,
    onFailure,
} = ApiClientTestUtils

describe('ApiClient.getFailureKind', () => {
    it.each(ApiClientMocks.failureKinds)('should read a %i answer as %s', (status, expected) => {
        const error = new AxiosError(
            'refused',
            'ERR_BAD_RESPONSE',
            undefined,
            undefined,
            createResponse(status),
        )

        expect(ApiClient.getFailureKind(error)).toBe(expected)
    })

    it('should read a call nothing answered as network', () =>
        expect(ApiClient.getFailureKind(new AxiosError('offline', 'ERR_NETWORK'))).toBe('network'))

    it('should read anything that is not an axios error as other', () =>
        expect(ApiClient.getFailureKind(new Error('thrown by hand'))).toBe('other'))
})

describe('ApiClient response interceptor', () => {
    beforeEach(() => {
        onSessionEnded.mockClear()
        ApiClient.onSessionEnded(onSessionEnded)
    })

    afterEach(() => {
        ApiClient.instance.defaults.adapter = originalAdapter
        ApiClient.onSessionEnded(() => undefined)
    })

    it.each(ApiClientMocks.sessionEndings)(
        'should end the session %i times on a %i answer',
        async (status, expectedCalls) => {
            ApiClient.instance.defaults.adapter = createRefusal(status)

            await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()

            expect(onSessionEnded).toHaveBeenCalledTimes(expectedCalls)
        },
    )

    it('should leave the session alone when the call never reached the server', async () => {
        ApiClient.instance.defaults.adapter = () =>
            Promise.reject(new AxiosError('offline', 'ERR_NETWORK'))

        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()

        expect(onSessionEnded).not.toHaveBeenCalled()
    })

    it('should hand the refusal on to its caller', async () => {
        ApiClient.instance.defaults.adapter = createRefusal(HttpStatus.UNAUTHORIZED)

        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toBeInstanceOf(AxiosError)
    })

    it('should call the handler once for each refusal', async () => {
        ApiClient.instance.defaults.adapter = createRefusal(HttpStatus.UNAUTHORIZED)

        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()
        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()

        expect(onSessionEnded).toHaveBeenCalledTimes(2)
    })

    it('should replace its handler rather than add a second one', async () => {
        const replacement = vi.fn()
        ApiClient.onSessionEnded(replacement)
        ApiClient.instance.defaults.adapter = createRefusal(HttpStatus.UNAUTHORIZED)

        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()

        expect(replacement).toHaveBeenCalledOnce()
        expect(onSessionEnded).not.toHaveBeenCalled()
    })

    it('should answer a refusal with no handler registered', async () => {
        ApiClient.onSessionEnded(() => undefined)
        ApiClient.instance.defaults.adapter = createRefusal(HttpStatus.UNAUTHORIZED)

        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toBeInstanceOf(AxiosError)
    })
})

describe('ApiClient failure notices', () => {
    beforeEach(async () => {
        onFailure.mockClear()
        ApiClient.onFailure(onFailure)

        // A success clears the refused-session flag, so every case starts from an untouched one.
        ApiClient.instance.defaults.adapter = () => Promise.resolve(createResponse(HttpStatus.OK))
        await ApiClient.instance.get(ApiClientMocks.path)
    })

    afterEach(() => {
        ApiClient.instance.defaults.adapter = originalAdapter
        ApiClient.onFailure(() => undefined)
    })

    it.each(ApiClientMocks.noticeKinds)(
        'should hand a %i answer to the notice handler as %s',
        async (status, expected) => {
            ApiClient.instance.defaults.adapter = createRefusal(status)

            await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()

            expect(onFailure).toHaveBeenCalledWith(expect.objectContaining({ kind: expected }))
        },
    )

    it('should carry the answer as the server worded it', async () => {
        ApiClient.instance.defaults.adapter = createRefusal(HttpStatus.FORBIDDEN)

        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()

        expect(onFailure).toHaveBeenCalledWith(
            expect.objectContaining({ kind: 'forbidden', status: '403 Refused' }),
        )
    })

    it('should carry the words and the data the answer added', async () => {
        ApiClient.instance.defaults.adapter = createRefusalCarrying(HttpStatus.FORBIDDEN, {
            message: 'Refused',
            title: 'The sandbox refused',
            detail: 'CastError',
            data: { case: 'server' },
        })

        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()

        expect(onFailure).toHaveBeenCalledWith(
            expect.objectContaining({
                title: 'The sandbox refused',
                detail: 'CastError',
                data: { case: 'server' },
            }),
        )
    })

    it('should stay quiet when the request asked it to', async () => {
        ApiClient.instance.defaults.adapter = createRefusal(HttpStatus.FORBIDDEN)

        await expect(
            ApiClient.instance.get(ApiClientMocks.path, { skipToast: true }),
        ).rejects.toThrow()

        expect(onFailure).not.toHaveBeenCalled()
    })

    it('should raise one notice for a token the server keeps refusing', async () => {
        ApiClient.instance.defaults.adapter = createRefusal(HttpStatus.UNAUTHORIZED)

        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()
        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()

        expect(onFailure).toHaveBeenCalledOnce()
    })

    it('should raise again once a call has succeeded', async () => {
        ApiClient.instance.defaults.adapter = createRefusal(HttpStatus.UNAUTHORIZED)
        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()

        ApiClient.instance.defaults.adapter = () => Promise.resolve(createResponse(HttpStatus.OK))
        await ApiClient.instance.get(ApiClientMocks.path)

        ApiClient.instance.defaults.adapter = createRefusal(HttpStatus.UNAUTHORIZED)
        await expect(ApiClient.instance.get(ApiClientMocks.path)).rejects.toThrow()

        expect(onFailure).toHaveBeenCalledTimes(2)
    })
})
