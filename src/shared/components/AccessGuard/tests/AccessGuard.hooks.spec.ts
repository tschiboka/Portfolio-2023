import { describe, expect, it } from 'vitest'
import { AccessGuardHooksTestUtils } from './AccessGuard.hooks.spec.utils'

const { readXmasFlag, buildSession } = AccessGuardHooksTestUtils

describe('useAccess', () => {
    it('should grant the feature when the settings list it', () =>
        expect(readXmasFlag(buildSession(['xmas2025']))).toBe('true'))

    it('should deny the feature when the settings omit it', () =>
        expect(readXmasFlag(buildSession(['another-feature']))).toBe('false'))

    it('should deny the feature when the settings carry no list at all', () =>
        expect(readXmasFlag(buildSession(undefined))).toBe('false'))

    it('should deny the feature when the list arrives as a string', () =>
        expect(readXmasFlag(buildSession('legacy-xmas2025'))).toBe('false'))
})
