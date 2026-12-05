// @ts-nocheck — skill example, outside the tsconfig include.

import { SessionMocks, TestMocks } from '@common-mocks'
import { Accessor, Harness } from '@common-ux/Test'
import { AppRoutes } from '@app'
import { Test } from '@shared-components/Screen/tests'
import { FeatureMockHandlers } from './Feature.mocks'
import type { ElementMap } from '@common-ux/Test'
import type { Buildable } from '@common-ux/Test/Server'

/**
 * Feature: the elements once, the flows once, and the `Render` that mounts it.
 *
 * A spec then reads as the business step it performs. Elements keep their own accessor through
 * `via`, so a shared component's contract is never restated here.
 */
export class FeatureHarness extends Harness {
    /** Renders the Feature screen behind the given handlers and returns the bound harness. */
    static Render({
        handlers = FeatureMockHandlers.Defaults,
    }: { handlers?: Buildable[] } = {}): FeatureHarness {
        const { container } = Test.Screen.Do.render({
            path: AppRoutes.Feature,
            handlers,
            session: { session: SessionMocks.build(), isAuthenticated: true },
        })
        const harness = new FeatureHarness()
        harness.markRendered(container)

        return harness
    }

    constructor() {
        super('Feature')
    }

    override get Elements() {
        return {
            heading: { role: 'heading', name: 'Feature' },
            form: { role: 'form', name: 'Feature form' },
            input: { label: 'Input 1' },
            save: { role: 'button', name: 'Save' },
            error: { role: 'alert' },
            items: { via: () => Test.Table('Items') },
        } satisfies ElementMap
    }

    override get Flow() {
        return {
            ...super.Flow,
            saveItem: async () => {
                await Accessor.user.type(this.Get.input(), TestMocks.prop3)
                await Accessor.user.click(this.Get.save())
            },
        }
    }
}
