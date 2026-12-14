import { RequestBuilder, HttpMethods } from '@common-ux/Test'
import { Server } from '@common-utils'
import { EmailVerificationMocks } from './EmailVerification.mocks'

const confirmPath = '/api/user/confirm'

/** POST /api/user/confirm — succeeds with a fresh session token. */
const postConfirm = RequestBuilder({
    path: confirmPath,
    method: HttpMethods.POST,
    response: EmailVerificationMocks.confirm,
})

/** POST /api/user/confirm — rejected with the server's message. */
const postConfirmRejected = RequestBuilder({
    path: confirmPath,
    method: HttpMethods.POST,
    status: Server.HttpStatus.BAD_REQUEST,
    response: { message: EmailVerificationMocks.rejectedMessage },
})

/** POST /api/user/confirm — rejected with no message, exercising the client fallback. */
const postConfirmRejectedNoMessage = RequestBuilder({
    path: confirmPath,
    method: HttpMethods.POST,
    status: Server.HttpStatus.BAD_REQUEST,
    response: {},
})

export const EmailVerificationMockHandlers = {
    Confirm: {
        Post: postConfirm,
        PostRejected: postConfirmRejected,
        PostRejectedNoMessage: postConfirmRejectedNoMessage,
    },
    Defaults: [postConfirm],
}
