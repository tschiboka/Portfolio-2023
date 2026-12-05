import { describe, it } from 'vitest'
import { UsersMocks } from './Users.mocks'
import { UsersSchema } from '../Users.schema'
import { ServerTest } from '../../../tests/ServerTest'
import type { LoginInput, TokenInput } from '..'

describe('validateUser', () => {
    it.each(Object.entries(UsersMocks.shortFields))(
        'should reject a %s below its minimum',
        (field, payload) => ServerTest.Expect.invalid(UsersSchema.validateUser(payload), field),
    )

    it.each(Object.entries(UsersMocks.longFields))(
        'should reject a %s above its maximum',
        (field, payload) => ServerTest.Expect.invalid(UsersSchema.validateUser(payload), field),
    )

    it('should reject an address the email rule refuses', () =>
        ServerTest.Expect.invalid(
            UsersSchema.validateUser(UsersMocks.invalidEmail.build()),
            'email',
        ))

    it('should reject a key the schema does not know', () =>
        ServerTest.Expect.invalid(
            UsersSchema.validateUser(UsersMocks.withPasswordConfirmation.build()),
        ))

    it('should accept a complete registration', () =>
        ServerTest.Expect.valid(UsersSchema.validateUser(UsersMocks.registration.build())))
})

describe('validateLogin', () => {
    it('should reject a pair with no values', () =>
        ServerTest.Expect.invalid(UsersSchema.validateLogin({} as LoginInput)))

    it('should reject an address that is not one', () =>
        ServerTest.Expect.invalid(
            UsersSchema.validateLogin(UsersMocks.malformedLogin.build()),
            'email',
        ))

    it('should accept a complete pair', () =>
        ServerTest.Expect.valid(UsersSchema.validateLogin(UsersMocks.login.build())))
})

describe('validateToken', () => {
    it('should reject a token that is missing', () =>
        ServerTest.Expect.invalid(UsersSchema.validateToken({} as TokenInput)))

    it('should reject a token that is empty', () =>
        ServerTest.Expect.invalid(
            UsersSchema.validateToken(UsersMocks.emptyToken.build()),
            'token',
        ))

    it('should accept a token that is there', () =>
        ServerTest.Expect.valid(UsersSchema.validateToken(UsersMocks.token.build())))
})
