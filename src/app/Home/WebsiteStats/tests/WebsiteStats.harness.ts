import { Regexp } from '@common-utils'
import { Test } from '@common-ux/Test'
import { WebsiteStatsMockHandlers } from './WebsiteStats.mockHandlers'
import { BreakdownTableConstants } from '../BreakdownTable'
import { HomeHarness } from '../../tests/Home.harness'
import { HomeMocks } from '../../tests/Home.mocks'
import type { ElementMap } from '@common-ux/Test'
import type { HomeRenderOptions } from '../../tests/Home.spec.types'

/**
 * Website Stats: the activity breakdown inside Home, reached through Home's harness.
 *
 * The table keeps its own accessor — the harness only says that the feature has one — while the
 * page heading and the stats region come from `HomeHarness`, so neither is restated here.
 */
export class WebsiteStatsHarness extends HomeHarness {
    /** Renders Home as an admin, since the stats block is hidden from everyone else. */
    static Render(
        options: HomeRenderOptions = {},
        harness = new WebsiteStatsHarness(),
    ): WebsiteStatsHarness {
        super.Render(
            {
                ...options,
                handlers: options.handlers ?? WebsiteStatsMockHandlers.Defaults,
                session: { session: HomeMocks.adminSession.build(), ...options.session },
            },
            harness,
        )

        return harness
    }

    constructor() {
        super('WebsiteStats')
    }

    override get Elements() {
        return {
            ...super.Elements,
            table: { via: () => Test.Table(Regexp.prefixWord(BreakdownTableConstants.name)) },
            errorMessage: { role: 'alert' },
            emptyState: { role: 'status' },
        } satisfies ElementMap
    }

    get Do() {
        return {
            ...super.Do,
            refresh: async () => await this.Get.table().Do.refresh(),
        }
    }
}
