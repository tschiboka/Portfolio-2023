import { ErrorMessageTestUtils } from './ErrorMessage.spec.utils'
import { Query } from '..'

const { FALLBACK, buildAxiosError } = ErrorMessageTestUtils

describe('getErrorMessage', () => {
    it('should return the server message when the response carries one', () =>
        expect(Query.getErrorMessage(buildAxiosError({ message: 'Token expired' }), FALLBACK)).toBe(
            'Token expired',
        ))

    it('should return the fallback when the server sends no message', () =>
        expect(Query.getErrorMessage(buildAxiosError({}), FALLBACK)).toBe(FALLBACK))

    it('should return the fallback when the response body is missing', () =>
        expect(Query.getErrorMessage(buildAxiosError(), FALLBACK)).toBe(FALLBACK))

    it('should prefer the server message over the fallback', () =>
        expect(
            Query.getErrorMessage(buildAxiosError({ message: 'Server wins' }), 'Fallback loses'),
        ).toBe('Server wins'))

    it('should return the empty server message rather than the fallback', () =>
        expect(Query.getErrorMessage(buildAxiosError({ message: '' }), FALLBACK)).toBe(''))
})
