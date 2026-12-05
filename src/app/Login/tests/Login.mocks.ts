import { vi } from 'vitest'
import { SettingsMocks, TestMocks, UserMocks } from '@common-mocks'
import { MockBuilder } from '@common-ux/Test'
import type { LoginFormData } from '../Login.types'

const setSession = vi.fn()

const loginSuccess = {
    token: TestMocks.token,
    user: UserMocks.build(),
    settings: [SettingsMocks.build()],
}

/** The credentials the form is filled with. */
const credentialsFixture: LoginFormData = {
    email: TestMocks.userEmail,
    password: TestMocks.userPassword,
}

const credentials = MockBuilder(credentialsFixture)

export const LoginMocks = { setSession, loginSuccess, credentials }
