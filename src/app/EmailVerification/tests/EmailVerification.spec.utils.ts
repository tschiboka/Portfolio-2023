import { Test } from '@shared-components/Screen/tests'
import { TestMocks } from '@common-mocks'
import { Paths } from '@common-utils'
import { EmailVerificationMockHandlers } from './EmailVerification.mockHandlers'
import { AppRoutes } from '../../../app'
import type { Buildable } from '@common-ux/Test/Server'

export const EmailVerificationTestUtils = {
    token: TestMocks.token,
    route: `${Paths.Client.App.EmailVerification}/${TestMocks.token}`,
    loginPath: Paths.Client.App.Login,
    labels: { heading: 'Verifying your email address' },
    messages: { rejected: 'Verification token expired' },
    rejectedHandlers: [EmailVerificationMockHandlers.Confirm.PostRejected] as Buildable[],
    rejectedWithoutMessageHandlers: [
        EmailVerificationMockHandlers.Confirm.PostRejectedNoMessage,
    ] as Buildable[],
    customRender: (handlers: Buildable[] = EmailVerificationMockHandlers.Defaults) =>
        Test.Screen.Do.render({
            path: AppRoutes.EmailVerification,
            route: [EmailVerificationTestUtils.route],
            handlers,
        }),
}
