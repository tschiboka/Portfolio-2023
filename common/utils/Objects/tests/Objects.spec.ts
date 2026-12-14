import { describe, it, expect } from 'vitest'
import { Objects } from '..'

describe('Objects.fromEntries', () => {
    it('should build an object identical to Object.fromEntries', () =>
        expect(
            Objects.fromEntries([
                ['a', 1],
                ['b', 'two'],
            ]),
        ).toEqual({ a: 1, b: 'two' }))

    it('should return an empty object for no entries', () =>
        expect(Objects.fromEntries([])).toEqual({}))

    it('should type the result as the caller-specified shape', () => {
        const filters = Objects.fromEntries<{ name: string }>([['name', 'ada']])
        expect(filters.name).toBe('ada')
    })
})

describe('Objects.pick', () => {
    it('should pick an array of keys that have defined values', () =>
        expect(Objects.pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])).toEqual({ a: 1, c: 3 }))

    it('should pick a single key', () =>
        expect(Objects.pick({ a: 1, b: 2 }, 'a')).toEqual({ a: 1 }))

    it('should omit keys whose value is undefined', () =>
        expect(Objects.pick({ a: 1, b: undefined }, ['a', 'b'])).toEqual({ a: 1 }))

    it('should omit keys whose value is null', () =>
        expect(Objects.pick({ a: null, b: 2 }, ['a', 'b'])).toEqual({ b: 2 }))

    it('should return an empty object when no requested key has a value', () =>
        expect(Objects.pick({ a: undefined, b: null }, 'a')).toEqual({}))

    it('should ignore keys not present on the source', () =>
        expect(Objects.pick({ a: 1 }, ['missing', 'a'])).toEqual({ a: 1 }))
})

describe('Objects.isShallowEqual', () => {
    it('should be true for identical objects', () =>
        expect(Objects.isShallowEqual({ a: 1, b: 'x' }, { a: 1, b: 'x' })).toBe(true))

    it('should be true for two empty objects', () =>
        expect(Objects.isShallowEqual({}, {})).toBe(true))

    it('should be false when a value differs', () =>
        expect(Objects.isShallowEqual({ a: 1, b: 2 }, { a: 1, b: 3 })).toBe(false))

    it('should be false when key counts differ (extra key on one side)', () => {
        expect(Objects.isShallowEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false)
        expect(Objects.isShallowEqual({ a: 1, b: 2 }, { a: 1 })).toBe(false)
    })

    it('should compare primitive values only (no deep traversal)', () =>
        expect(Objects.isShallowEqual({ a: [1, 2] }, { a: [1, 2] })).toBe(false))

    it('should be true regardless of key insertion order', () =>
        expect(Objects.isShallowEqual({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(true))

    it('should be true for equal undefined values', () =>
        expect(Objects.isShallowEqual({ a: undefined }, { a: undefined })).toBe(true))

    it('should be false for undefined vs a defined value', () =>
        expect(Objects.isShallowEqual({ a: undefined }, { a: 1 })).toBe(false))

    it('should be false for null vs undefined', () =>
        expect(Objects.isShallowEqual({ a: null }, { a: undefined })).toBe(false))

    it('should be false for falsy-but-unequal values (false vs 0)', () =>
        expect(Objects.isShallowEqual({ a: false }, { a: 0 })).toBe(false))

    it('should be false for NaN values (NaN !== NaN)', () =>
        expect(Objects.isShallowEqual({ a: NaN }, { a: NaN })).toBe(false))
})

describe('Objects.tryParse', () => {
    it('should read the JSON it is given', () =>
        expect(Objects.tryParse('{"a":1}')).toEqual({ a: 1 }))

    it('should read the value as the shape the caller names', () => {
        const parsed = Objects.tryParse<{ a: number }>('{"a":1}')
        expect(parsed?.a).toBe(1)
    })

    it('should give nothing when there is no text', () =>
        expect(Objects.tryParse(undefined)).toBeUndefined())

    it('should give nothing for an empty string', () =>
        expect(Objects.tryParse('')).toBeUndefined())

    it('should give nothing rather than throwing on text that will not parse', () =>
        expect(Objects.tryParse('not json')).toBeUndefined())
})
