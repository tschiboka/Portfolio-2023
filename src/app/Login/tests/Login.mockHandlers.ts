import { RequestBuilder, MockBuilder, HttpMethods } from '@common-ux/Test'
import { ApiMessage, Server } from '@common-utils'
import { SettingsMocks } from '@common-mocks'
import { LoginMocks } from './Login.mocks'
import type { ErrorResponse } from '@common-utils'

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
    response: LoginMocks.loginSuccess,
})

/** The refusal the server words itself. */
const postLoginRejected = postLogin.reject(
    Server.HttpStatus.BAD_REQUEST,
    MockBuilder<ErrorResponse>({ message: ApiMessage.invalidCredentials() }),
)

/** The refusal that carries no words, so the screen falls back to its own. */
const postLoginRejectedNoMessage = postLogin.reject(
    Server.HttpStatus.BAD_REQUEST,
    MockBuilder<ErrorResponse>({ message: undefined }),
)

export const LoginMockHandlers = {
    Settings: { Get: getSettings, GetHeld: getSettingsHeld },
    Login: {
        Post: postLogin,
        PostRejected: postLoginRejected,
        PostRejectedNoMessage: postLoginRejectedNoMessage,
    },
    Defaults: [getSettings, postLogin],
}
