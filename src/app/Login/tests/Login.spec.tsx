import { waitFor } from '@testing-library/react'
import { Paths } from '@common-utils'
import { SettingsMocks, UserMocks } from '@common-mocks'
import { Test } from '@shared-components/Screen/tests'
import { LoginMocks } from './Login.mocks'
import { LoginMockHandlers } from './Login.mockHandlers'
import { LoginHarness } from './Login.harness'
import { LoginTestUtils } from './Login.spec.utils'

const { fields, form: formLabel } = LoginTestUtils.labels
const { setSession } = LoginMocks

describe('Login', () => {
    beforeEach(() => vi.clearAllMocks())

    describe('Layout', () => {
        it('should render the headings', () => {
            const Login = LoginHarness.Render()

            Login.Expect.text.heading('Login')
            Login.Expect.text.subheading('Tschiboka Personal App')
        })

        it('should render both fields, the form and the login button', () => {
            const Login = LoginHarness.Render()

            Login.Expect.visible.email()
            Login.Expect.visible.password()
            Login.Expect.visible.form()
            Login.Expect.enabled.loginButton()
        })
    })

    describe('Registration button', () => {
        it('should offer register when the settings allow it', async () => {
            const Login = LoginHarness.Render()
            await Login.Wait.registerButton()
        })

        it('should hide register when the settings forbid it', async () => {
            const Login = LoginHarness.Render({
                handlers: [
                    LoginMockHandlers.Settings.Get.updateResponse((builder) =>
                        builder.setValue('settings', {
                            ...SettingsMocks.build(),
                            enableUserRegistration: false,
                        }),
                    ),
                ],
            })

            await Login.Wait.loginButton()
            Login.Expect.absent.registerButton()
        })

        it('should navigate to the register page when it is pressed', async () => {
            const Login = LoginHarness.Render()

            await Login.Wait.registerButton()
            await Login.Do.click('registerButton')

            expect(Test.Screen.Get.navigatedTo()).toBe(Paths.Client.App.Register)
        })
    })

    describe('Validation', () => {
        it('should report an error when the form is submitted empty', async () => {
            const Login = LoginHarness.Render()

            await Login.Do.click('loginButton')
            await waitFor(() => expect(Test.Form(formLabel).Has.errorMsgs()).toBe(true))
        })

        it('should report an error when the email is too short', async () => {
            const Login = LoginHarness.Render()

            await Login.Do.fill('email', 'ab@c.co')
            await Login.Do.click('loginButton')

            await waitFor(() => expect(Test.Form(formLabel).Has.errorMsgs()).toBe(true))
        })

        it('should report an error when the password is missing', async () => {
            const Login = LoginHarness.Render()

            await Login.Do.fill('email', LoginMocks.credentials.build().email)
            await Login.Do.click('loginButton')

            await waitFor(() => expect(Test.Form(formLabel).Has.errorMsgs()).toBe(true))
        })

        it('should report an error when the password is too short', async () => {
            const Login = LoginHarness.Render()

            await Login.Do.fill('email', LoginMocks.credentials.build().email)
            await Login.Do.fill('password', 'short')
            await Login.Do.click('loginButton')

            await waitFor(() => expect(Test.Form(formLabel).Has.errorMsgs()).toBe(true))
        })

        it('should not sign in while the form is invalid', async () => {
            const Login = LoginHarness.Render()

            await Login.Do.click('loginButton')
            await waitFor(() => expect(Test.Form(formLabel).Has.errorMsgs()).toBe(true))

            expect(setSession).not.toHaveBeenCalled()
            expect(Test.Screen.Has.navigated()).toBe(false)
        })
    })

    describe('Sign in', () => {
        it('should set the session from the response', async () => {
            const Login = LoginHarness.Render()

            await Login.Flow.signIn()

            await waitFor(() =>
                expect(setSession).toHaveBeenCalledWith({
                    token: LoginMocks.loginSuccess.token,
                    user: UserMocks.build(),
                    settings: SettingsMocks.build(),
                }),
            )
        })

        it('should navigate home on a successful sign in', async () => {
            const Login = LoginHarness.Render()

            await Login.Flow.signIn()
            await Test.Screen.Wait.navigatedTo(Paths.Client.App.Home)
        })

        it('should show the server message when the credentials are rejected', async () => {
            const Login = LoginHarness.Render({
                handlers: [LoginMockHandlers.Settings.Get, LoginMockHandlers.Login.PostRejected],
            })

            await Login.Flow.signIn()
            await Login.Wait.errorMessage()
        })

        it('should not sign in or navigate when the credentials are rejected', async () => {
            const Login = LoginHarness.Render({
                handlers: [LoginMockHandlers.Settings.Get, LoginMockHandlers.Login.PostRejected],
            })

            await Login.Flow.signIn()
            await Login.Wait.errorMessage()

            expect(setSession).not.toHaveBeenCalled()
            expect(Test.Screen.Has.navigated()).toBe(false)
        })
    })

    describe('Password reveal', () => {
        it('should render the password field as a password by default', () => {
            LoginHarness.Render()
            expect(Test.Form(formLabel).Input(fields.password).Get.type()).toBe('password')
        })

        it('should reveal the password when the toggle is pressed', async () => {
            const Login = LoginHarness.Render()
            await Login.Flow.revealPassword()
            expect(Test.Form(formLabel).Input(fields.password).Get.type()).toBe('text')
        })

        it('should hide the password again on a second press', async () => {
            const Login = LoginHarness.Render()

            await Login.Flow.revealPassword()
            await Login.Flow.revealPassword()

            expect(Test.Form(formLabel).Input(fields.password).Get.type()).toBe('password')
        })
    })

    describe('Loading state', () =>
        it('should show the loading indicator until the settings answer', async () => {
            LoginHarness.Render({ handlers: [LoginMockHandlers.Settings.GetHeld] })
            await waitFor(() => expect(Test.LoadingIndicator.Has.isLoading()).toBe(true))

            LoginMockHandlers.Settings.GetHeld.release()
            await waitFor(() => expect(Test.LoadingIndicator.Has.isLoading()).toBe(false))
        }))
})
