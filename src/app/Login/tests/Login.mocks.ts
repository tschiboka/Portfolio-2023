import { vi } from 'vitest'
import { MockBuilder, SettingsMocks, TestMocks, UserMocks } from '@common-mocks'
import type { PostLoginResponse } from '@common-types'
import type { LoginFormData } from '../Login.types'

const setSession = vi.fn()

/** The response a successful sign-in adopts. */
const loginSuccess = MockBuilder<PostLoginResponse>({
    token: TestMocks.token,
    user: UserMocks.build(),
    settings: SettingsMocks.build(),
})

/** The credentials the form is filled with. */
const credentialsFixture: LoginFormData = {
    email: TestMocks.userEmail,
    password: TestMocks.userPassword,
}

const credentials = MockBuilder(credentialsFixture)

export const LoginMocks = { setSession, loginSuccess, credentials }
