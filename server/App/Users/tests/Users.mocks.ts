import { MockBuilder } from '@common-mocks/MockBuilder'
import { TestMocks } from '@common-mocks'
import { UsersConstants } from '../Users.constants'
import type { PostUserRequest } from '@common-types'
import type { LoginInput, RegistrationPayload, TokenInput } from '..'

/** A registration the schema accepts: every identity value comes from the shared primitives. */
const registration = MockBuilder<PostUserRequest>({
    fullName: TestMocks.userFullName,
    userName: TestMocks.userName,
    email: TestMocks.userEmail,
    password: TestMocks.userPassword,
})

/** The same identity as a browser might send it: padded, and the address in capitals. */
const unnormalised = MockBuilder<PostUserRequest>({
    fullName: `  ${TestMocks.userFullName}  `,
    userName: `  ${TestMocks.userName}  `,
    email: `  ${TestMocks.userEmail.toUpperCase()}  `,
    password: TestMocks.userPassword,
})

/** A registration nobody holds yet — the success and user-cap cases need one. */
const newcomer = registration
    .setValue('userName', 'newcomer')
    .setValue('email', 'newcomer@example.com')

/** A registration whose address the schema refuses. */
const invalidEmail = registration.setValue('email', 'not-an-email')

/** The payload `confirm` turns into a user — the fields a signed token carries. */
const registrationToken = MockBuilder<RegistrationPayload>({
    fullName: TestMocks.userFullName,
    userName: TestMocks.userName,
    email: TestMocks.userEmail,
    password: 'stored-password-hash',
    isAdmin: false,
    active: false,
    verified: false,
})

/** A registration carrying a key the schema does not know — the browser's `passwordConfirmation`. */
const withPasswordConfirmation = MockBuilder<PostUserRequest & { passwordConfirmation: string }>({
    fullName: TestMocks.userFullName,
    userName: TestMocks.userName,
    email: TestMocks.userEmail,
    password: TestMocks.userPassword,
    passwordConfirmation: TestMocks.userPassword,
})

/** One character below each field's minimum. */
const shortFields = {
    fullName: registration
        .setValue('fullName', 'a'.repeat(UsersConstants.fieldLimits.fullName.min - 1))
        .build(),
    userName: registration
        .setValue('userName', 'a'.repeat(UsersConstants.fieldLimits.userName.min - 1))
        .build(),
    email: registration
        .setValue('email', 'a'.repeat(UsersConstants.fieldLimits.email.min - 1))
        .build(),
    password: registration
        .setValue('password', 'a'.repeat(UsersConstants.fieldLimits.password.min - 1))
        .build(),
}

/** One character above each field's maximum. */
const longFields = {
    fullName: registration
        .setValue('fullName', 'a'.repeat(UsersConstants.fieldLimits.fullName.max + 1))
        .build(),
    userName: registration
        .setValue('userName', 'a'.repeat(UsersConstants.fieldLimits.userName.max + 1))
        .build(),
    email: registration
        .setValue('email', 'a'.repeat(UsersConstants.fieldLimits.email.max + 1))
        .build(),
    password: registration
        .setValue('password', 'a'.repeat(UsersConstants.fieldLimits.password.max + 1))
        .build(),
}

/** A login pair the schema accepts. */
const login = MockBuilder<LoginInput>({
    email: TestMocks.userEmail,
    password: TestMocks.userPassword,
})

/** A login pair whose address is not an address. */
const malformedLogin = login.setValue('email', 'not-an-email')

/** A token input the schema accepts. */
const token = MockBuilder<TokenInput>({ token: TestMocks.token })

/** A token input carrying nothing. */
const emptyToken = token.setValue('token', '')

export const UsersMocks = {
    registration,
    unnormalised,
    newcomer,
    invalidEmail,
    registrationToken,
    withPasswordConfirmation,
    shortFields,
    longFields,
    login,
    malformedLogin,
    token,
    emptyToken,
}
