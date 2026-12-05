import { waitFor } from '@testing-library/react'
import { Paths } from '@common-utils'
import { Test } from '@shared-components/Screen/tests'
import { RegisterMockHandlers } from './Register.mockHandlers'
import { RegisterHarness } from './Register.harness'
import { RegisterTestUtils } from './Register.spec.utils'

const { fields, form: formLabel } = RegisterTestUtils.labels

describe('Register', () => {
    describe('Layout', () => {
        it('should render the headings', () => {
            const Register = RegisterHarness.Render()

            Register.Expect.text.heading('Register')
            Register.Expect.text.subheading('Tschiboka Personal App')
        })

        it('should render every field', () => {
            const Register = RegisterHarness.Render()

            Register.Expect.visible.fullName()
            Register.Expect.visible.userName()
            Register.Expect.visible.email()
            Register.Expect.visible.password()
            Register.Expect.visible.confirm()
        })

        it('should render both buttons and label the form', () => {
            const Register = RegisterHarness.Render()

            Register.Expect.enabled.registerButton()
            Register.Expect.enabled.loginButton()
            Register.Expect.visible.form()
        })
    })

    describe('Navigation', () =>
        it('should navigate to the login page when the login button is pressed', async () => {
            const Register = RegisterHarness.Render()

            await Register.Do.click('loginButton')

            expect(Test.Screen.Get.navigatedTo()).toBe(Paths.Client.App.Login)
        }))

    describe('Validation', () => {
        it('should report an error when the form is submitted empty', async () => {
            const Register = RegisterHarness.Render()

            await Register.Flow.submitRegistration()

            await waitFor(() => expect(Test.Form(formLabel).Has.errorMsgs()).toBe(true))
        })

        it('should report an error when the full name is too short', async () => {
            const Register = RegisterHarness.Render()

            await Register.Do.fill('fullName', 'Ab')
            await Register.Flow.submitRegistration()

            await waitFor(() => expect(Test.Form(formLabel).Has.errorMsgs()).toBe(true))
        })

        it('should report an error when no email is given', async () => {
            const Register = RegisterHarness.Render()

            await Register.Do.fill('fullName', 'Valid Name')
            await Register.Do.fill('userName', 'validuser')
            await Register.Flow.submitRegistration()

            await waitFor(() => expect(Test.Form(formLabel).Has.errorMsgs()).toBe(true))
        })

        it('should report an error when the password is too short', async () => {
            const Register = RegisterHarness.Render()

            await Register.Do.fill('fullName', 'Valid Name')
            await Register.Do.fill('userName', 'validuser')
            await Register.Do.fill('email', 'valid@email.com')
            await Register.Do.fill('password', 'short')
            await Register.Flow.submitRegistration()

            await waitFor(() => expect(Test.Form(formLabel).Has.errorMsgs()).toBe(true))
        })

        it('should report an error when the confirmation differs', async () => {
            const Register = RegisterHarness.Render()

            await Register.Flow.fillRegistration()
            await Register.Do.fill('confirm', 'DifferentPass1!')
            await Register.Flow.submitRegistration()

            await waitFor(() => expect(Test.Form(formLabel).Has.errorMsgs()).toBe(true))
        })

        it('should not navigate while the form is invalid', async () => {
            const Register = RegisterHarness.Render()

            await Register.Flow.submitRegistration()

            await waitFor(() => expect(Test.Form(formLabel).Has.errorMsgs()).toBe(true))
            expect(Test.Screen.Has.navigated()).toBe(false)
        })
    })

    describe('Registration', () => {
        it('should show the confirmation once registration succeeds', async () => {
            const Register = RegisterHarness.Render()

            await Register.Flow.fillRegistration()
            await Register.Flow.submitRegistration()

            await Register.Wait.successMessage()
        })

        it('should disable the register button after a success', async () => {
            const Register = RegisterHarness.Render()

            await Register.Flow.fillRegistration()
            await Register.Flow.submitRegistration()
            await Register.Wait.successMessage()

            Register.Expect.disabled.registerButton()
        })

        it('should show the server message when registration fails', async () => {
            const Register = RegisterHarness.Render({
                handlers: [RegisterMockHandlers.PostRejected],
            })

            await Register.Flow.fillRegistration()
            await Register.Flow.submitRegistration()

            await Register.Wait.failureMessage()
        })

        it('should keep the register button enabled after a failure', async () => {
            const Register = RegisterHarness.Render({
                handlers: [RegisterMockHandlers.PostRejected],
            })

            await Register.Flow.fillRegistration()
            await Register.Flow.submitRegistration()
            await Register.Wait.failureMessage()

            Register.Expect.enabled.registerButton()
        })

        it('should clear the failure message when a later submit succeeds', async () => {
            const Register = RegisterHarness.Render({
                handlers: [RegisterMockHandlers.PostRejected],
            })

            await Register.Flow.fillRegistration()
            await Register.Flow.submitRegistration()
            await Register.Wait.failureMessage()

            Test.Screen.Set.handlers(RegisterMockHandlers.Post)

            await Register.Flow.submitRegistration()
            await Register.Wait.successMessage()

            Register.Expect.absent.failureMessage()
        })
    })

    describe('Autofill', () =>
        it.each([
            [fields.fullName, 'name'],
            [fields.userName, 'nickname'],
            [fields.email, 'email'],
            [fields.password, 'new-password'],
            [fields.confirm, 'new-password'],
        ])('should declare the %s autofill token', (field, token) => {
            RegisterHarness.Render()

            expect(Test.Form(formLabel).Input(field).Get.autoComplete()).toBe(token)
        }))

    describe('Password reveal', () => {
        it('should reveal the password when the toggle is pressed', async () => {
            const Register = RegisterHarness.Render()

            await Register.Flow.revealPassword()

            expect(Test.Form(formLabel).Input(fields.password).Get.type()).toBe('text')
        })

        it('should hide the password again on a second press', async () => {
            const Register = RegisterHarness.Render()

            await Register.Flow.revealPassword()
            await Register.Flow.revealPassword()

            expect(Test.Form(formLabel).Input(fields.password).Get.type()).toBe('password')
        })
    })

    describe('Loading state', () => {
        it('should not show the loading indicator before submitting', () => {
            RegisterHarness.Render()

            expect(Test.LoadingIndicator.Has.isLoading()).toBe(false)
        })

        it('should show the loading indicator while the call is in flight', async () => {
            const Register = RegisterHarness.Render({ handlers: [RegisterMockHandlers.PostHeld] })

            await Register.Flow.fillRegistration()
            await Register.Flow.submitRegistration()

            await waitFor(() => expect(Test.LoadingIndicator.Has.isLoading()).toBe(true))

            RegisterMockHandlers.PostHeld.release()

            await waitFor(() => expect(Test.LoadingIndicator.Has.isLoading()).toBe(false))
        })
    })
})
