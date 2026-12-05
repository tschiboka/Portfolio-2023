import { RegisterMocks } from './Register.mocks'
import { RegisterTestUtils } from './Register.spec.utils'
import { RegisterConstants } from '../Register.constants'

const { isValid } = RegisterTestUtils
const { fieldLimits, passwordRules } = RegisterConstants

describe('RegisterSchema', () => {
    it('should accept a complete form', () => expect(isValid()).toBe(true))

    describe('fullName', () => {
        it.each([
            ['digits', 'Valid 1'],
            ['symbols', 'Valid@Name'],
        ])('should reject a full name holding %s', (_case, fullName) =>
            expect(isValid(RegisterMocks.registrationForm.modify({ fullName }))).toBe(false),
        )

        it('should reject a full name under the minimum', () =>
            expect(
                isValid(
                    RegisterMocks.registrationForm.modify({
                        fullName: 'A'.repeat(fieldLimits.fullName.min - 1),
                    }),
                ),
            ).toBe(false))

        it('should reject a full name over the maximum', () =>
            expect(
                isValid(
                    RegisterMocks.registrationForm.modify({
                        fullName: 'A'.repeat(fieldLimits.fullName.max + 1),
                    }),
                ),
            ).toBe(false))

        it('should accept an apostrophe and a hyphen', () =>
            expect(
                isValid(RegisterMocks.registrationForm.modify({ fullName: "O'Brien-Smith" })),
            ).toBe(true))
    })

    describe('userName', () => {
        it('should reject a user name under the minimum', () =>
            expect(
                isValid(
                    RegisterMocks.registrationForm.modify({
                        userName: 'a'.repeat(fieldLimits.userName.min - 1),
                    }),
                ),
            ).toBe(false))

        it('should reject a user name over the maximum', () =>
            expect(
                isValid(
                    RegisterMocks.registrationForm.modify({
                        userName: 'a'.repeat(fieldLimits.userName.max + 1),
                    }),
                ),
            ).toBe(false))
    })

    describe('email', () => {
        it('should reject an address over the maximum', () =>
            expect(
                isValid(
                    RegisterMocks.registrationForm.modify({
                        email: `${'a'.repeat(fieldLimits.email.max)}@mail.com`,
                    }),
                ),
            ).toBe(false))

        it('should not check the address format — only the server does', () =>
            expect(isValid(RegisterMocks.registrationForm.modify({ email: 'not-an-email' }))).toBe(
                true,
            ))
    })

    describe('password', () => {
        it.each([
            ['VALIDPASS1!', passwordRules[0].subject],
            ['validpass1!', passwordRules[1].subject],
            ['ValidPass!', passwordRules[2].subject],
            ['ValidPass12', passwordRules[3].subject],
        ])('should reject %s, which lacks %s', (password, _subject) =>
            expect(
                isValid(
                    RegisterMocks.registrationForm.modify({
                        password,
                        passwordConfirmation: password,
                    }),
                ),
            ).toBe(false),
        )

        it('should reject a password under the minimum', () =>
            expect(
                isValid(
                    RegisterMocks.registrationForm.modify({
                        password: 'Aa1!',
                        passwordConfirmation: 'Aa1!',
                    }),
                ),
            ).toBe(false))
    })

    describe('passwordConfirmation', () =>
        it('should reject a confirmation that differs', () =>
            expect(
                isValid(
                    RegisterMocks.registrationForm.modify({ passwordConfirmation: 'Different1!' }),
                ),
            ).toBe(false)))
})
