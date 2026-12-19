import { describe, expect, it, vi } from 'vitest'
import { Router } from '../Router'
import type { TypedRouter } from '../Router.types'

describe('Router', () => {
    it('should return something express can mount', () => {
        const router = Router()
        expect(typeof router).toBe('function')
        expect(typeof router.use).toBe('function')
    })

    it('should give every call a router of its own', () => expect(Router()).not.toBe(Router()))

    it.each(['get', 'post', 'put', 'patch', 'delete', 'all'])('should carry the %s verb', (verb) =>
        expect(typeof Router()[verb as keyof TypedRouter]).toBe('function'),
    )

    it('should hand the router back so registrations chain', () => {
        const router = Router()
        expect(router.get('/ping', vi.fn())).toBe(router)
    })
})
