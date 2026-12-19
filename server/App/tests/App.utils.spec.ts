import { describe, expect, it } from 'vitest'
import { AppUtils } from '../App.utils'

describe('isValidationError', () => {
    it('should accept an error carrying a status and errors', () => {
        const error = Object.assign(new Error('bad'), { status: 400, errors: [] })

        expect(AppUtils.isValidationError(error)).toBe(true)
    })

    it('should refuse a plain error', () =>
        expect(AppUtils.isValidationError(new Error('plain'))).toBe(false))
})

describe('getApiSpec', () =>
    it('should find the app API entry point', () => {
        const spec = AppUtils.getApiSpec()?.replaceAll('\\', '/')

        expect(spec?.endsWith('api/app/openapi.yaml')).toBe(true)
    }))
