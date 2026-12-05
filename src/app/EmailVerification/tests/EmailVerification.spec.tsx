import { waitFor } from '@testing-library/react'
import { ClientMessage, Paths } from '@common-utils'
import { Test } from '@shared-components/Screen/tests'
import { EmailVerificationMocks } from './EmailVerification.mocks'
import { EmailVerificationMockHandlers } from './EmailVerification.mockHandlers'
import { EmailVerificationHarness } from './EmailVerification.harness'

const { Confirm } = EmailVerificationMockHandlers

describe('EmailVerification', () => {
    describe('Layout', () => {
        it('should render the page heading', () => {
            const EmailVerification = EmailVerificationHarness.Render()
            EmailVerification.Expect.text.heading('Verifying your email address')
        })

        it('should centre the page heading', () => {
            const EmailVerification = EmailVerificationHarness.Render()
            EmailVerification.Expect.class.heading('typo--center')
        })
    })

    describe('Verification', () => {
        it('should show the success message once the token is confirmed', async () => {
            const EmailVerification = EmailVerificationHarness.Render()
            await EmailVerification.Wait.message()

            EmailVerification.Expect.text.message(ClientMessage.Success.Verified('email'))
        })

        it('should tone the message as a success', async () => {
            const EmailVerification = EmailVerificationHarness.Render()
            await EmailVerification.Wait.message()

            EmailVerification.Expect.class.message('typo--success')
        })

        it('should render the server message when the token is rejected', async () => {
            const EmailVerification = EmailVerificationHarness.Render({
                handlers: [Confirm.PostRejected],
            })

            await EmailVerification.Wait.message()
            EmailVerification.Expect.text.message(EmailVerificationMocks.rejectedMessage)
        })

        it('should tone the message as a failure', async () => {
            const EmailVerification = EmailVerificationHarness.Render({
                handlers: [Confirm.PostRejected],
            })

            await EmailVerification.Wait.message()
            EmailVerification.Expect.class.message('typo--error')
        })

        it('should fall back to the client message when the server sends none', async () => {
            const EmailVerification = EmailVerificationHarness.Render({
                handlers: [Confirm.PostRejectedNoMessage],
            })

            await EmailVerification.Wait.message()
            EmailVerification.Expect.text.message(ClientMessage.Failure.Verify('email'))
        })
    })

    describe('Routing', () => {
        it('should navigate to the login page after a success', async () => {
            EmailVerificationHarness.Render()
            await Test.Screen.Wait.navigatedTo(Paths.Client.App.Login)
        })

        it('should not navigate when the token is rejected', async () => {
            const EmailVerification = EmailVerificationHarness.Render({
                handlers: [Confirm.PostRejected],
            })

            await EmailVerification.Wait.message()
            expect(Test.Screen.Has.navigated()).toBe(false)
        })
    })

    describe('Request count', () => {
        it('should confirm once for a token route', async () => {
            const before = Confirm.Post.callCount()
            const EmailVerification = EmailVerificationHarness.Render()

            await EmailVerification.Wait.message()
            expect(Confirm.Post.callCount() - before).toBe(1)
        })

        it('should not confirm when the route carries no token', async () => {
            const before = Confirm.Post.callCount()
            const EmailVerification = EmailVerificationHarness.Render({
                route: Paths.Client.App.EmailVerification,
            })

            await waitFor(() => expect(EmailVerification.Has.heading()).toBe(false))
            expect(Confirm.Post.callCount() - before).toBe(0)
        })
    })

    describe('Token guard', () =>
        it('should confirm again when the token changes', async () => {
            const before = Confirm.PostRejected.callCount()
            const EmailVerification = EmailVerificationHarness.Render({
                handlers: [Confirm.PostRejected],
                switchTo: EmailVerificationMocks.changedToken,
            })

            await EmailVerification.Wait.message()
            await EmailVerification.Do.click('switchToken')

            await waitFor(() => expect(Confirm.PostRejected.callCount() - before).toBe(2))
        }))
})
