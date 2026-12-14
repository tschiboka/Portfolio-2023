import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Server, ApiMessage } from '@common-utils'
import { AppMiddlewareTestUtils } from './App.middleware.spec.utils'
import { LogModel } from '../Log'
import { ServerTest } from '../../tests/ServerTest'

describe('error', () => {
    beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => undefined))

    it('should answer an Server.ApiError with its status and message', async () => {
        const app = AppMiddlewareTestUtils.buildAppThrowing(
            new Server.ApiError(Server.HttpStatus.CONFLICT, ApiMessage.exists('user')),
        )
        const { status, body } = await ServerTest.Serve.request(app, '/boom')

        expect(status).toBe(Server.HttpStatus.CONFLICT)
        expect(body).toEqual({ message: ApiMessage.exists('user') })
    })

    it('should answer a plain error with 500 and a generic message', async () => {
        const app = AppMiddlewareTestUtils.buildAppThrowing(new Error('unexpected'))
        const { status, body } = await ServerTest.Serve.request(app, '/boom')

        expect(status).toBe(Server.HttpStatus.INTERNAL_SERVER_ERROR)
        expect(body).toEqual({ message: ApiMessage.internalServerError() })
    })

    it('should answer when the log write fails', async () => {
        vi.spyOn(LogModel.prototype, 'save').mockRejectedValue(new Error('log down'))
        const app = AppMiddlewareTestUtils.buildAppThrowing(
            new Server.ApiError(Server.HttpStatus.BAD_REQUEST, ApiMessage.invalid('token')),
        )

        const { status } = await ServerTest.Serve.request(app, '/boom')

        expect(status).toBe(Server.HttpStatus.BAD_REQUEST)
    })
})
