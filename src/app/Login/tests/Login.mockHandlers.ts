import { RequestBuilder, MockBuilder, HttpMethods } from '@common-ux/Test'
import { HttpStatus } from '@common-utils'
import { SettingsMocks } from '@common-mocks'
import { LoginMocks } from './Login.mocks'

const settingsOptions = {
    path: '/api/settings',
    method: HttpMethods.GET,
    response: MockBuilder({ settings: SettingsMocks.build() }),
}

const getSettings = RequestBuilder(settingsOptions)

/** GET /api/settings — held, so a test can see the screen before the answer lands. */
const getSettingsHeld = RequestBuilder({ ...settingsOptions, hold: true })

const postLogin = RequestBuilder({
    path: '/api/user/login',
    method: HttpMethods.POST,
    response: MockBuilder(LoginMocks.loginSuccess),
})

const postLoginRejected = RequestBuilder({
    path: '/api/user/login',
    method: HttpMethods.POST,
    status: HttpStatus.BAD_REQUEST,
    response: MockBuilder({ message: 'Invalid email or password' }),
})

export const LoginMockHandlers = {
    Settings: { Get: getSettings, GetHeld: getSettingsHeld },
    Login: { Post: postLogin, PostRejected: postLoginRejected },
    Defaults: [getSettings, postLogin],
}
