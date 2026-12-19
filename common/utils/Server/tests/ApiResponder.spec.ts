import { describe, it, expect } from 'vitest'
import { ApiMessage } from '@common-utils'
import { ApiResponderTestUtils } from './ApiResponder.spec.utils'
import { Server } from '..'

const { createResponse } = ApiResponderTestUtils

describe('ApiResponder error methods', () => {
    describe('badRequest', () => {
        it('should produce a 400 Server.ApiError from a string', () => {
            const result = Server.ApiResponder.badRequest('Bad Content')
            expect(result).toBeInstanceOf(Server.ApiError)
            expect(result.status).toBe(Server.HttpStatus.BAD_REQUEST)
            expect(result.message).toBe('Bad Content')
        })

        it('should title the refusal as an invalid request', () => {
            const result = Server.ApiResponder.badRequest('Bad Content')
            expect(result.context.title).toBe(ApiMessage.invalidRequest())
        })

        it('should let the caller replace the title through its context', () => {
            const result = Server.ApiResponder.badRequest('Bad Content', { title: 'Custom title' })
            expect(result.context).toEqual({ title: 'Custom title' })
        })

        it('should extract a message from a validation result', () => {
            const result = Server.ApiResponder.badRequest({
                error: { details: [{ message: 'Name is required' }] },
            })
            expect(result.status).toBe(Server.HttpStatus.BAD_REQUEST)
            expect(result.message).toBe('Name is required')
        })

        it('should extract a message from an Error instance', () => {
            const result = Server.ApiResponder.badRequest(new Error('boom'))
            expect(result.status).toBe(Server.HttpStatus.BAD_REQUEST)
            expect(result.message).toBe('boom')
        })

        it('should extract the summary message when no details are present', () => {
            const result = Server.ApiResponder.badRequest({ error: { message: 'Invalid token' } })
            expect(result.message).toBe('Invalid token')
        })

        it('should carry an empty message for an empty string', () => {
            const result = Server.ApiResponder.badRequest('')
            expect(result.status).toBe(Server.HttpStatus.BAD_REQUEST)
            expect(result.message).toBe('')
        })

        it.each([
            ['null', null],
            ['a number', 42],
            ['a boolean', true],
        ])('should throw when it cannot extract a message from %s', (_label, input) =>
            expect(() => Server.ApiResponder.badRequest(input)).toThrow(
                'ResolveErrorMessage: expected a string, an Error, or a validation result',
            ),
        )
    })

    describe('notFound', () =>
        it('should produce a 404 with capitalised resource wording', () => {
            const result = Server.ApiResponder.notFound('exercise')
            expect(result).toBeInstanceOf(Server.ApiError)
            expect(result.status).toBe(Server.HttpStatus.NOT_FOUND)
            expect(result.message).toBe('Exercise not found')
        }))

    describe('invalidId', () =>
        it('should produce a 400 with "Invalid <resource> id"', () => {
            const result = Server.ApiResponder.invalidId('exercise')
            expect(result).toBeInstanceOf(Server.ApiError)
            expect(result.status).toBe(Server.HttpStatus.BAD_REQUEST)
            expect(result.message).toBe('Invalid exercise id')
        }))
})

describe('ApiResponder fixed-word error methods', () => {
    describe('forbidden', () =>
        it('should build the error with the fixed wording', () => {
            const result = Server.ApiResponder.forbidden()
            expect(result).toBeInstanceOf(Server.ApiError)
            expect(result.status).toBe(Server.HttpStatus.FORBIDDEN)
            expect(result.message).toBe('Forbidden: access denied!')
        }))

    describe('unauthorized', () =>
        it('should carry the given message', () => {
            const result = Server.ApiResponder.unauthorized('Token expired!')
            expect(result).toBeInstanceOf(Server.ApiError)
            expect(result.status).toBe(Server.HttpStatus.UNAUTHORIZED)
            expect(result.message).toBe('Token expired!')
        }))

    describe('conflict', () =>
        it('should carry the given message', () => {
            const result = Server.ApiResponder.conflict('Already exists')
            expect(result).toBeInstanceOf(Server.ApiError)
            expect(result.status).toBe(Server.HttpStatus.CONFLICT)
            expect(result.message).toBe('Already exists')
        }))

    describe('internalServerError', () => {
        it('should default to the standard message', () => {
            const result = Server.ApiResponder.internalServerError()
            expect(result).toBeInstanceOf(Server.ApiError)
            expect(result.status).toBe(Server.HttpStatus.INTERNAL_SERVER_ERROR)
            expect(result.message).toBe('Internal Server Error')
        })

        it('should accept an override message', () => {
            const result = Server.ApiResponder.internalServerError('boom')
            expect(result.status).toBe(Server.HttpStatus.INTERNAL_SERVER_ERROR)
            expect(result.message).toBe('boom')
        })
    })
})

describe('ApiResponder success methods', () => {
    describe('ok', () => {
        it('should emit 200 with the object flat (no wrapper)', () => {
            const { captured, response } = createResponse()
            const returned = Server.ApiResponder.ok(response, { routines: [] })
            expect(returned).toBe(response)
            expect(captured.statusCode).toBe(Server.HttpStatus.OK)
            expect(captured.body).toEqual({ routines: [] })
        })

        it('should emit the object without a `success` or `data` key', () => {
            const { captured, response } = createResponse()
            Server.ApiResponder.ok(response, { items: [1, 2] })
            expect(captured.body).toEqual({ items: [1, 2] })
            expect('success' in (captured.body as object)).toBe(false)
            expect('data' in (captured.body as object)).toBe(false)
        })

        it('should emit an empty object as `{}`', () => {
            const { captured, response } = createResponse()
            Server.ApiResponder.ok(response, {})
            expect(captured.statusCode).toBe(Server.HttpStatus.OK)
            expect(captured.body).toEqual({})
        })
    })

    describe('created', () => {
        it('should return the response for chaining', () => {
            const { response } = createResponse()
            const returned = Server.ApiResponder.created(response)
            expect(returned).toBe(response)
        })

        it('should emit 201 with the payload when provided', () => {
            const { captured, response } = createResponse()
            Server.ApiResponder.created(response, { id: 1 })
            expect(captured.statusCode).toBe(Server.HttpStatus.CREATED)
            expect(captured.body).toEqual({ id: 1 })
        })

        it('should emit 201 with an empty object payload as `{}`', () => {
            const { captured, response } = createResponse()
            Server.ApiResponder.created(response, {})
            expect(captured.statusCode).toBe(Server.HttpStatus.CREATED)
            expect(captured.body).toEqual({})
        })

        it('should emit 201 with an empty body when no payload is given', () => {
            const { captured, response } = createResponse()
            Server.ApiResponder.created(response)
            expect(captured.statusCode).toBe(Server.HttpStatus.CREATED)
            expect(captured.sent).toBe(true)
            expect(captured.body).toBeUndefined()
        })
    })

    describe('text', () =>
        it('should emit a plain string body with 200', () => {
            const { captured, response } = createResponse()
            Server.ApiResponder.text(response, '<<<OK>>>')
            expect(captured.statusCode).toBe(Server.HttpStatus.OK)
            expect(captured.contentType).toBe('text/plain')
            expect(captured.body).toBe('<<<OK>>>')
        }))
})
