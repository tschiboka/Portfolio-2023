import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Server, ApiMessage } from '@common-utils'
import { AppMiddlewareTestUtils } from './App.middleware.spec.utils'
import { App } from '../App'
import { AppMiddleware } from '../App.middleware'
import { LogModel } from '../Log'
import { ServerTest } from '../../tests/ServerTest'

describe('contract', () =>
    it('should refuse a path the API document does not declare', async () => {
        const app = App.create()
        app.use(AppMiddleware.error)

        const { status } = await ServerTest.Serve.request(app, '/not-in-the-api')

        expect(status).toBe(Server.HttpStatus.NOT_FOUND)
    }))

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

    it('should answer a validator refusal with its status, title and errors', async () => {
        const errors = [{ path: 'email', message: 'must be a string' }]
        const app = AppMiddlewareTestUtils.buildAppThrowing(
            Object.assign(new Error('request/body/email must be a string'), {
                status: Server.HttpStatus.BAD_REQUEST,
                errors,
            }),
        )
        const { status, body } = await ServerTest.Serve.request(app, '/boom')

        expect(status).toBe(Server.HttpStatus.BAD_REQUEST)
        expect(body).toEqual({
            title: ApiMessage.invalidRequest(),
            message: 'request/body/email must be a string',
            data: { errors },
        })
    })

    it('should leave the title off a validator refusal that is not a bad request', async () => {
        const app = AppMiddlewareTestUtils.buildAppThrowing(
            Object.assign(new Error('unsupported media type'), {
                status: Server.HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                errors: [],
            }),
        )
        const { status, body } = await ServerTest.Serve.request(app, '/boom')

        expect(status).toBe(Server.HttpStatus.UNSUPPORTED_MEDIA_TYPE)
        expect(body).toEqual({ message: 'unsupported media type', data: { errors: [] } })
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
