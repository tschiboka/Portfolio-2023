import { describe, it, expect } from 'vitest'
import { toBoolean } from '../ToBoolean'
import type { Nullish } from '../../../Generics'

describe('Booleans.Optional.toBoolean', () =>
    it.each<[Nullish<string>, boolean]>([
        ['true', true],
        ['false', false],
        ['', false],
        ['TRUE', false],
        ['true ', false],
        [null, false],
        [undefined, false],
    ])('should return %j for toBoolean(%j)', (value, expected) =>
        expect(toBoolean(value)).toBe(expected),
    ))
