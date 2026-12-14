import { describe, it, expect } from 'vitest'
import { Server } from '..'
import type { ApiError } from '../ApiError'

describe('ApiError', () => {
    it('should be an instance of Error', () => {
        const error = new Server.ApiError(Server.HttpStatus.NOT_FOUND, 'Exercise not found')
        expect(error).toBeInstanceOf(Error)
    })

    it('should set the message from the constructor', () => {
        const error = new Server.ApiError(Server.HttpStatus.BAD_REQUEST, 'Bad Content')
        expect(error.message).toBe('Bad Content')
    })

    it('should default the name to "Server.ApiError"', () => {
        const error = new Server.ApiError(Server.HttpStatus.NOT_FOUND, 'Exercise not found')
        expect(error.name).toBe('ApiError')
    })

    it.each([
        [Server.HttpStatus.BAD_REQUEST, 'Bad request'],
        [Server.HttpStatus.UNAUTHORIZED, 'Unauthorized'],
        [Server.HttpStatus.FORBIDDEN, 'Forbidden'],
        [Server.HttpStatus.NOT_FOUND, 'Not found'],
        [Server.HttpStatus.CONFLICT, 'Conflict'],
        [Server.HttpStatus.INTERNAL_SERVER_ERROR, 'Internal error'],
    ])('should carry the correct status code %i', (status, message) => {
        const error = new Server.ApiError(status, message)
        expect(error.status).toBe(status)
        expect(error.status).toBeTypeOf('number')
    })

    it('should be catchable as an Error via throw', () => {
        let caught: unknown
        try {
            throw new Server.ApiError(Server.HttpStatus.NOT_FOUND, 'Exercise not found')
        } catch (err) {
            caught = err
        }
        expect(caught).toBeInstanceOf(Server.ApiError)
        expect((caught as ApiError).status).toBe(Server.HttpStatus.NOT_FOUND)
        expect((caught as ApiError).message).toBe('Exercise not found')
    })
})
