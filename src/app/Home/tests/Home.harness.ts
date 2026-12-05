import { SessionMocks } from '@common-mocks'
import { Harness } from '@common-ux/Test'
import { AppRoutes } from '@app'
import { Test } from '@shared-components/Screen/tests'
import type { ElementMap } from '@common-ux/Test'
import type { HomeRenderOptions } from './Home.spec.types'

/**
 * Home: the page a visitor lands on, with its stats block nested inside it.
 *
 * A sub-feature's harness extends this one, so its spec reaches the page around it without
 * repeating a query the page already owns.
 */
export class HomeHarness extends Harness {
    /** Renders Home behind the given handlers and session, returning the bound harness. */
    static Render(options: HomeRenderOptions = {}, harness = new HomeHarness()): HomeHarness {
        const { container } = Test.Screen.Do.render({
            path: AppRoutes.Home,
            handlers: options.handlers ?? [],
            session: { session: SessionMocks.build(), isAuthenticated: true, ...options.session },
        })
        harness.markRendered(container)

        return harness
    }

    constructor(context = 'Home') {
        super(context)
    }

    override get Elements() {
        return {
            heading: { role: 'heading', name: 'Home' },
            welcomeHeading: { role: 'heading', name: 'Welcome, friends!' },
            xmasButton: { role: 'button', name: 'Xmas Corner' },
            statsRegion: { role: 'region', name: 'Website Stats' },
        } satisfies ElementMap
    }
}
