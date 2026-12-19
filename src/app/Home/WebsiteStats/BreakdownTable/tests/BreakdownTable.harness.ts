import { Test } from '@common-ux/Test'
import { WebsiteStatsHarness } from '../../tests/WebsiteStats.harness'
import type { ElementMap } from '@common-ux/Test'
import type { HomeRenderOptions } from '../../../tests/Home.spec.types'

/**
 * Breakdown Table: the feed's rows, their type pill and the details a row can open.
 *
 * Both come from the page it sits in, so only what this sub-feature adds is declared here.
 */
export class BreakdownTableHarness extends WebsiteStatsHarness {
    /** Renders the page around the table as an admin, since the stats hide from everyone else. */
    static Render(options: HomeRenderOptions = {}): BreakdownTableHarness {
        const harness = new BreakdownTableHarness()
        super.Render(options, harness)

        return harness
    }

    constructor() {
        super()
    }

    override get Elements() {
        return {
            ...super.Elements,
            summaryPill: { via: () => Test.Pill('message (1)') },
            rowActions: { role: 'button', name: 'Row actions' },
            detailsDialog: { role: 'dialog', name: 'Message Details' },
            errorDetailsDialog: { role: 'dialog', name: 'Error Details' },
        } satisfies ElementMap
    }

    get Do() {
        return {
            ...super.Do,
            openDetails: async () => await this.Get.table().Do.clickAction('Details'),
        }
    }
}
