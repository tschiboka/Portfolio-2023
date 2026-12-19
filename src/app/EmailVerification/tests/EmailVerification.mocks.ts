import { PostConfirmResponse } from '@api/app'
import { MockBuilder } from '@common-ux/Test'
import { TestMocks } from '@common-mocks'

export const EmailVerificationMocks = {
    confirm: MockBuilder<PostConfirmResponse>({
        token: { token: TestMocks.token, created: TestMocks.createdAt },
    }),
    rejectedMessage: 'Verification token expired',
    changedToken: 'mock-jwt-token-changed',
}
