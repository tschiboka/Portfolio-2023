import { LoginMocks } from './Login.mocks'
import { LoginTestUtils } from './Login.spec.utils'
import { LoginConstants } from '../Login.constants'

const { isValid } = LoginTestUtils
const { email, password } = LoginConstants.fieldLimits

describe('LoginSchema', () => {
    it('should accept the known credentials', () => expect(isValid()).toBe(true))

    describe('email', () => {
        it('should reject a missing email', () =>
            expect(isValid(LoginMocks.credentials.modify({ email: '' }))).toBe(false))

        it('should reject an email under the minimum', () =>
            expect(
                isValid(LoginMocks.credentials.modify({ email: 'a'.repeat(email.min - 1) })),
            ).toBe(false))

        it('should reject an email over the maximum', () =>
            expect(
                isValid(
                    LoginMocks.credentials.modify({ email: `${'a'.repeat(email.max)}@mail.com` }),
                ),
            ).toBe(false))
    })

    describe('password', () => {
        it('should reject a missing password', () =>
            expect(isValid(LoginMocks.credentials.modify({ password: '' }))).toBe(false))

        it('should reject a password under the minimum', () =>
            expect(
                isValid(LoginMocks.credentials.modify({ password: 'a'.repeat(password.min - 1) })),
            ).toBe(false))

        it('should reject a password over the maximum', () =>
            expect(
                isValid(LoginMocks.credentials.modify({ password: 'a'.repeat(password.max + 1) })),
            ).toBe(false))
    })
})
