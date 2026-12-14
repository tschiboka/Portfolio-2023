import { RequestBuilder, MockBuilder, HttpMethods } from '@common-ux/Test'
import { SettingsMocks, UserMocks } from '@common-mocks'

const sessionOptions = {
    path: '/api/user/session',
    method: HttpMethods.GET,
    response: MockBuilder({
        user: UserMocks.build(),
        settings: SettingsMocks.build(),
    }),
}

/** GET /api/user/session — the session a stored token rehydrates into. */
const getSession = RequestBuilder(sessionOptions)

/** The same answer, held, so a case can see the provider before it lands. */
const getSessionHeld = RequestBuilder({ ...sessionOptions, hold: true })

export const SessionMockHandlers = {
    Session: { Get: getSession, GetHeld: getSessionHeld },
    Defaults: [getSession],
}
