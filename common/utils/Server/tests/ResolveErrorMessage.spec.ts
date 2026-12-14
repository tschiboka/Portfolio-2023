import { describe, it, expect } from 'vitest'
import { Server } from '..'

describe('ResolveErrorMessage', () => {
    it('should return a plain string unchanged', () => {
        expect(Server.ResolveErrorMessage('Bad Content')).toBe('Bad Content')
        expect(Server.ResolveErrorMessage('')).toBe('')
    })

    it('should return the message from an Error instance', () => {
        expect(Server.ResolveErrorMessage(new Error('boom'))).toBe('boom')
        expect(Server.ResolveErrorMessage(new TypeError('bad type'))).toBe('bad type')
        expect(Server.ResolveErrorMessage(new Error(''))).toBe('')
    })

    it('should extract the first detail message from a validation result', () => {
        const result = {
            error: { details: [{ message: 'Name is required' }, { message: 'Ignored' }] },
        }
        expect(Server.ResolveErrorMessage(result)).toBe('Name is required')
    })

    it('should extract the top-level error message when no details are present', () =>
        expect(Server.ResolveErrorMessage({ error: { message: 'Invalid token' } })).toBe(
            'Invalid token',
        ))

    it('should prefer the details message over the top-level message', () => {
        const result = {
            error: { details: [{ message: 'From details' }], message: 'From summary' },
        }
        expect(Server.ResolveErrorMessage(result)).toBe('From details')
    })

    it.each([
        ['null', null],
        ['undefined', undefined],
        ['a number', 42],
        ['a boolean', true],
        ['an empty object', {}],
        ['an object without error', { foo: 'bar' }],
        ['an error with empty message', { error: { message: '' } }],
        ['details with empty message', { error: { details: [{ message: '' }] } }],
    ])('should throw for %s with no extractable message', (_label, input) =>
        expect(() => Server.ResolveErrorMessage(input)).toThrow(
            'ResolveErrorMessage: expected a string, an Error, or a validation result',
        ),
    )

    it('should throw for a validation result with details but no message on the item', () =>
        expect(() =>
            Server.ResolveErrorMessage({ error: { details: [{ other: 'x' }] } }),
        ).toThrow())

    it('should inspect only the first detail', () => {
        const result = { error: { details: [{ message: '' }, { message: 'Found later' }] } }
        expect(() => Server.ResolveErrorMessage(result)).toThrow(
            'ResolveErrorMessage: expected a string, an Error, or a validation result',
        )
    })

    it('should throw when the first detail entry is null even if a later one is valid', () => {
        const result = { error: { details: [null, { message: 'Found later' }] } }
        expect(() => Server.ResolveErrorMessage(result)).toThrow()
    })
})
