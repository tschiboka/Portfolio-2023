import { Harness } from '@common-ux/Test'
import { Paths } from '@common-utils'
import { TestMocks } from '@common-mocks'
import { AppRoutes } from '@app'
import { Test } from '@shared-components/Screen/tests'
import { EmailVerificationMockHandlers } from './EmailVerification.mockHandlers'
import { EmailVerificationTestUtils } from './EmailVerification.spec.utils'
import type { ElementMap } from '@common-ux/Test'
import type { Buildable } from '@common-ux/Test/Server'

/**
 * The verification screen mounted at the token it carries.
 */
const withToken = `${Paths.Client.App.EmailVerification}/${TestMocks.token}`

export class EmailVerificationHarness extends Harness {
    /** Renders the screen at `route` behind the given handlers and returns the bound harness. */
    static Render({
        handlers = EmailVerificationMockHandlers.Defaults,
        route = withToken,
        switchTo,
    }: {
        handlers?: Buildable[]
        route?: string
        switchTo?: string
    } = {}): EmailVerificationHarness {
        const { container } = Test.Screen.Do.render({
            path: AppRoutes.EmailVerification,
            route: [route],
            handlers,
            children: switchTo ? EmailVerificationTestUtils.tokenSwitch(switchTo) : undefined,
        })
        const harness = new EmailVerificationHarness()
        harness.markRendered(container)

        return harness
    }

    constructor() {
        super('EmailVerification')
    }

    /**
     * Email verification: the page heading, and the answer that follows it.
     *
     * `message` is the second heading — the first is the title, always present. A route without a
     * token renders nothing at all, which is why `route` is a parameter. `switchTo` replaces the
     * screen with itself plus a control that re-addresses it, for cases that change the token.
     */
    override get Elements() {
        return {
            heading: { role: 'heading', name: 'Verifying your email address' },
            message: { role: 'heading', index: 1 },
            switchToken: { role: 'button', name: EmailVerificationTestUtils.switchLabel },
        } satisfies ElementMap
    }
}
