import { describe, it, expect } from 'vitest'
import { Query } from '..'

describe('Query.extractEntities', () => {
    it('should return the entity collection stored under the key', () => {
        const body = {
            difficulties: [
                { value: 'beginner', label: 'Beginner' },
                { value: 'intermediate', label: 'Intermediate' },
            ],
        }
        expect(Query.extractEntities(body, 'difficulties')).toEqual(body.difficulties)
    })

    it('should return an empty array when the key is absent', () => {
        const body = { difficulties: [] as { value: string }[] }
        expect(Query.extractEntities(body, 'missing')).toEqual([])
    })

    it('should return an empty array when the body is undefined', () =>
        expect(Query.extractEntities(undefined, 'difficulties')).toEqual([]))

    it('should return an empty array when the body is null', () =>
        expect(Query.extractEntities(null, 'difficulties')).toEqual([]))

    it('should return an empty array when the value under the key is an empty array', () => {
        const body = { equipment: [] as { value: string }[] }
        expect(Query.extractEntities(body, 'equipment')).toEqual([])
    })

    it('should work with any entity shape', () => {
        const body = { exercises: [{ _id: '1' }, { _id: '2' }] }
        expect(Query.extractEntities(body, 'exercises')).toEqual([{ _id: '1' }, { _id: '2' }])
    })
})
