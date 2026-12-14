import { RequestBuilder, MockBuilder, HttpMethods } from '@common-ux/Test'
import { Server } from '@common-utils'
import { RegisterMocks } from './Register.mocks'

const registerOptions = {
    path: '/api/user/register',
    method: HttpMethods.POST,
    request: RegisterMocks.registration,
    response: MockBuilder(RegisterMocks.registerSuccess),
}

/** POST /api/user/register — accepts the payload it declares, and only that payload. */
const postRegister = RequestBuilder(registerOptions)

/** POST /api/user/register — held, so a test can see the screen while the call is in flight. */
const postRegisterHeld = RequestBuilder({ ...registerOptions, hold: true })

/** POST /api/user/register — refuses the registration with the server's message. */
const postRegisterRejected = RequestBuilder({
    path: '/api/user/register',
    method: HttpMethods.POST,
    status: Server.HttpStatus.BAD_REQUEST,
    response: MockBuilder({ message: RegisterMocks.rejectedMessage }),
})

export const RegisterMockHandlers = {
    Post: postRegister,
    PostHeld: postRegisterHeld,
    PostRejected: postRegisterRejected,
    Defaults: [postRegister],
}
