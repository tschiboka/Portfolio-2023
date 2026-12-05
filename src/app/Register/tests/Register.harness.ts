import { Accessor, Harness } from '@common-ux/Test'
import { AppRoutes } from '@app'
import { Test } from '@shared-components/Screen/tests'
import { RegisterMocks } from './Register.mocks'
import { RegisterMockHandlers } from './Register.mockHandlers'
import type { ElementMap } from '@common-ux/Test'
import type { Buildable } from '@common-ux/Test/Server'

/**
 * Register: the form's fields, the journeys through it, and the answers it shows.
 *
 * Both messages are named by the mock's own text, so the copy lives in one place.
 */
export class RegisterHarness extends Harness {
    /** Renders the Register screen behind the given handlers and returns the bound harness. */
    static Render({
        handlers = RegisterMockHandlers.Defaults,
    }: { handlers?: Buildable[] } = {}): RegisterHarness {
        const { container } = Test.Screen.Do.render({ path: AppRoutes.Register, handlers })
        const harness = new RegisterHarness()
        harness.markRendered(container)

        return harness
    }

    constructor() {
        super('Register')
    }

    override get Elements() {
        return {
            heading: { role: 'heading', name: 'Register' },
            subheading: { role: 'heading', name: 'Tschiboka Personal App' },
            form: { role: 'form', name: 'Register form' },
            fullName: { label: 'Full name' },
            userName: { label: 'User name' },
            email: { label: 'Email' },
            password: { label: 'Password' },
            confirm: { label: 'Confirm' },
            registerButton: { role: 'button', name: 'Register' },
            loginButton: { role: 'button', name: 'Login' },
            passwordReveal: { role: 'button', name: 'Toggle password visibility', index: 0 },
            confirmReveal: { role: 'button', name: 'Toggle password visibility', index: 1 },
            successMessage: { text: RegisterMocks.registerSuccess.message },
            failureMessage: { text: RegisterMocks.rejectedMessage },
        } satisfies ElementMap
    }

    override get Flow() {
        return {
            ...super.Flow,
            fillRegistration: async () => {
                const registration = RegisterMocks.registration.build()

                await Accessor.user.type(this.Get.fullName(), registration.fullName)
                await Accessor.user.type(this.Get.userName(), registration.userName)
                await Accessor.user.type(this.Get.email(), registration.email)
                await Accessor.user.type(this.Get.password(), registration.password)
                await Accessor.user.type(this.Get.confirm(), registration.password)
            },
            submitRegistration: async () => await Accessor.user.click(this.Get.registerButton()),
            revealPassword: async () => await Accessor.user.click(this.Get.passwordReveal()),
        }
    }
}
