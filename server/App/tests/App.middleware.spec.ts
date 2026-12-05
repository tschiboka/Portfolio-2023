import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError, ApiMessage, HttpStatus } from '@common-utils'
import { AppMiddlewareTestUtils } from './App.middleware.spec.utils'
import { LogModel } from '../Log'
import { ServerTest } from '../../tests/ServerTest'

describe('error', () => {
    beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => undefined))

    it('should answer an ApiError with its status and message', async () => {
        const app = AppMiddlewareTestUtils.appThrowing(
            new ApiError(HttpStatus.CONFLICT, ApiMessage.exists('user')),
        )
        const { status, body } = await ServerTest.Serve.request(app, '/boom')

        expect(status).toBe(HttpStatus.CONFLICT)
        expect(body).toEqual({ message: ApiMessage.exists('user') })
    })

    it('should answer a plain error with 500 and a generic message', async () => {
        const app = AppMiddlewareTestUtils.appThrowing(new Error('unexpected'))
        const { status, body } = await ServerTest.Serve.request(app, '/boom')

        expect(status).toBe(HttpStatus.INTERNAL_SERVER_ERROR)
        expect(body).toEqual({ message: ApiMessage.internalServerError() })
    })

    it('should answer when the log write fails', async () => {
        vi.spyOn(LogModel.prototype, 'save').mockRejectedValue(new Error('log down'))
        const app = AppMiddlewareTestUtils.appThrowing(
            new ApiError(HttpStatus.BAD_REQUEST, ApiMessage.invalid('token')),
        )

        const { status } = await ServerTest.Serve.request(app, '/boom')

        expect(status).toBe(HttpStatus.BAD_REQUEST)
    })
})
