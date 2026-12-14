import { describe, it, expect } from 'vitest'
import { ApiTransformersTestUtils } from './ApiTransformers.spec.utils'
import { Transformer } from '..'
import type { TestResource } from './ApiTransformers.spec.types'
import type { EmptyObject } from '../../Generics'

const { buildObjectId } = ApiTransformersTestUtils

describe('ApiTransformers.toApiResource', () => {
    it('should convert a top-level ObjectId id to a string', () => {
        const doc = { toObject: () => ({ _id: buildObjectId('64b000000000000000000000') }) }
        const result = Transformer.Api.toApiResource<{ _id: string }>(doc)
        expect(result._id).toBe('64b000000000000000000000')
    })

    it('should recursively convert ObjectIds in arrays', () => {
        const doc = {
            toObject: () => ({ tags: [buildObjectId('64b111111111111111111111'), 'plain'] }),
        }
        const result = Transformer.Api.toApiResource<{ tags: string[] }>(doc)
        expect(result.tags).toEqual(['64b111111111111111111111', 'plain'])
    })

    it('should recursively convert ObjectIds in nested objects', () => {
        const doc = {
            toObject: () => ({ a: { id: buildObjectId('64c222222222222222222222') } }),
        }
        const result = Transformer.Api.toApiResource<{ a: { id: string } }>(doc)
        expect(result.a.id).toBe('64c222222222222222222222')
    })

    it('should strip __v and __t version keys', () => {
        const doc = { toObject: () => ({ name: 'push', __v: 0, __t: 'x' }) }
        const result = Transformer.Api.toApiResource<{ name: string }>(doc)
        expect(result).toEqual({ name: 'push' })
    })

    it('should leave an already-string id unchanged', () => {
        const doc = { toObject: () => ({ _id: 'already-a-string' }) }
        const result = Transformer.Api.toApiResource<{ _id: string }>(doc)
        expect(result._id).toBe('already-a-string')
    })

    it('should pass primitives and null/undefined through', () => {
        const doc = { toObject: () => ({ a: 1, b: null, c: undefined, d: true, e: 'x' }) }
        const result = Transformer.Api.toApiResource<{
            a: number
            b: null
            c?: string
            d: boolean
            e: string
        }>(doc)
        expect(result).toEqual({ a: 1, b: null, c: undefined, d: true, e: 'x' })
    })

    it('should convert a full document including ownerId and entries', () => {
        const doc = {
            toObject: () => ({
                _id: buildObjectId('64d333333333333333333333'),
                name: 'Push Day',
                source: 'user',
                ownerId: buildObjectId('64e444444444444444444444'),
                entries: [{ exerciseId: buildObjectId('64f555555555555555555555'), order: 1 }],
            }),
        }
        const result = Transformer.Api.toApiResource<TestResource>(doc)
        expect(result._id).toBe('64d333333333333333333333')
        expect(result.name).toBe('Push Day')
        expect(result.ownerId).toBe('64e444444444444444444444')
    })

    it('should strip __v and __t at nested levels too', () => {
        const doc = {
            toObject: () => ({ nested: { __v: 2, __t: 'x', name: 'inner' } }),
        }
        const result = Transformer.Api.toApiResource<{ nested: { name: string } }>(doc)
        expect(result).toEqual({ nested: { name: 'inner' } })
    })

    it('should convert a bare ObjectId returned at the root', () => {
        const doc = { toObject: () => buildObjectId('64a000000000000000000000') }
        const result = Transformer.Api.toApiResource<unknown>(doc)
        expect(result).toBe('64a000000000000000000000')
    })

    it('should leave an empty object as {}', () => {
        const doc = { toObject: () => ({}) }
        const result = Transformer.Api.toApiResource<EmptyObject>(doc)
        expect(result).toEqual({})
    })

    it('should match any object whose toString is 24-hex, by design (duck typing)', () => {
        // Not a real ObjectId, but stringifies identically — the util matches on form, not type.
        const fake = { toString: () => '64a000000000000000000000', notAnId: true }
        const doc = { toObject: () => fake }
        expect(Transformer.Api.toApiResource<string>(doc)).toBe('64a000000000000000000000')
    })

    it('should pass null/undefined array elements through', () => {
        const doc = { toObject: () => [null, undefined, 1] }
        expect(Transformer.Api.toApiResource<unknown[]>(doc)).toEqual([null, undefined, 1])
    })

    it('should mangle a Buffer-like binary object into its numeric-index entries (documented behaviour)', () => {
        const buffer = { 0: 1, 1: 2, length: 2 }
        const doc = { toObject: () => buffer }
        const result = Transformer.Api.toApiResource<unknown>(doc)
        // isObject(Buffer) is true → recurses into numeric keys; not ObjectId, so left as-is.
        expect(result).toEqual({ 0: 1, 1: 2, length: 2 })
    })
})
