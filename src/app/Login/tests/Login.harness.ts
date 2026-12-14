import { Accessor, Harness } from '@common-ux/Test'
import { AppRoutes } from '@app'
import { Test } from '@shared-components/Screen/tests'
import { LoginMocks } from './Login.mocks'
import { LoginMockHandlers } from './Login.mockHandlers'
import { LoginTestUtils } from './Login.spec.utils'
import type { ElementMap } from '@common-ux/Test'
import type { Buildable } from '@common-ux/Test/Server'

/**
 * Login: the fields, the sign-in journey, and the state the settings decide.
 *
 * The register button belongs to the settings response, so its absence is a declared element
 * rather than a missing query.
 */
export class LoginHarness extends Harness {
    /** Renders the Login screen behind the given handlers and returns the bound harness. */
    static Render({
        handlers = LoginMockHandlers.Defaults,
    }: { handlers?: Buildable[] } = {}): LoginHarness {
        const { container } = Test.Screen.Do.render({
            path: AppRoutes.Login,
            session: { setSession: LoginMocks.setSession },
            handlers,
        })
        const harness = new LoginHarness()
        harness.markRendered(container)

        return harness
    }

    constructor() {
        super('Login')
    }

    override get Elements() {
        return {
            heading: { role: 'heading', name: 'Login' },
            subheading: { role: 'heading', name: 'Tschiboka Personal App' },
            form: { role: 'form', name: 'Login form' },
            email: { label: 'Email' },
            password: { label: 'Password' },
            loginButton: { role: 'button', name: 'Login' },
            registerButton: { role: 'button', name: 'Register' },
            passwordReveal: { role: 'button', name: 'Toggle password visibility' },
            emailError: {
                via: () =>
                    new Accessor(
                        Test.Form(LoginTestUtils.labels.form)
                            .Input(LoginTestUtils.labels.fields.email)
                            .Get.errorMsg(),
                        'Login email error',
                    ),
            },
            passwordError: {
                via: () =>
                    new Accessor(
                        Test.Form(LoginTestUtils.labels.form)
                            .Input(LoginTestUtils.labels.fields.password)
                            .Get.errorMsg(),
                        'Login password error',
                    ),
            },
            submitError: {
                via: () =>
                    new Accessor(
                        Test.Form(LoginTestUtils.labels.form).Get.submitErrorMsg(),
                        'Login submit error',
                    ),
            },
        } satisfies ElementMap
    }

    override get Flow() {
        return {
            ...super.Flow,
            signIn: async () => {
                const credentials = LoginMocks.credentials.build()

                await Accessor.user.type(this.Get.email(), credentials.email)
                await Accessor.user.type(this.Get.password(), credentials.password)
                await Accessor.user.click(this.Get.loginButton())
            },
        }
    }
}
