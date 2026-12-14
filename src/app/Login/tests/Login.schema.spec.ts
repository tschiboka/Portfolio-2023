import { LoginMocks } from './Login.mocks'
import { LoginTestUtils } from './Login.spec.utils'
import { LoginConstants } from '../Login.constants'

const { isValid, buildEmailOfLength } = LoginTestUtils
const { email, password } = LoginConstants.fieldLimits

describe('LoginSchema', () => {
    it('should accept the known credentials', () => expect(isValid()).toBe(true))

    describe('email', () => {
        it('should reject a missing email', () =>
            expect(isValid(LoginMocks.credentials.modify({ email: '' }))).toBe(false))

        it('should accept an email of exactly the minimum', () =>
            expect(
                isValid(LoginMocks.credentials.modify({ email: buildEmailOfLength(email.min) })),
            ).toBe(true))

        it('should accept an email of exactly the maximum', () =>
            expect(
                isValid(LoginMocks.credentials.modify({ email: buildEmailOfLength(email.max) })),
            ).toBe(true))

        it('should reject an email under the minimum', () =>
            expect(
                isValid(
                    LoginMocks.credentials.modify({ email: buildEmailOfLength(email.min - 1) }),
                ),
            ).toBe(false))

        it('should reject an email over the maximum', () =>
            expect(
                isValid(
                    LoginMocks.credentials.modify({ email: buildEmailOfLength(email.max + 1) }),
                ),
            ).toBe(false))

        it('should reject an address with no domain', () =>
            expect(isValid(LoginMocks.credentials.modify({ email: 'someone@elsewhere' }))).toBe(
                false,
            ))
    })

    describe('password', () => {
        it('should reject a missing password', () =>
            expect(isValid(LoginMocks.credentials.modify({ password: '' }))).toBe(false))

        it('should accept a password of exactly the minimum', () =>
            expect(
                isValid(LoginMocks.credentials.modify({ password: 'a'.repeat(password.min) })),
            ).toBe(true))

        it('should accept a password of exactly the maximum', () =>
            expect(
                isValid(LoginMocks.credentials.modify({ password: 'a'.repeat(password.max) })),
            ).toBe(true))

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
