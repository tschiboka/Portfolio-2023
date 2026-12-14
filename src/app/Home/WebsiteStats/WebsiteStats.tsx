import { Section, Stack } from '@common-ux'
import { WebsiteStatsQueries } from './WebsiteStats.queries'
import { BreakdownTable, BreakdownTableController } from './BreakdownTable'

/**
 * The website stats section: the activity table under the home dashboard.
 *
 * A failed read says so through the queue, so nothing is repeated here.
 *
 * @example
 * <WebsiteStats />
 */
export const WebsiteStats = () => {
    const controller = BreakdownTableController.useTable()
    const { data: websiteStats, ...websiteStatsQuery } = WebsiteStatsQueries.ActivityFeed.useGet({
        params: controller.params,
    })

    return (
        <Section title="Website Stats">
            <Stack.Vertical gap="8">
                <BreakdownTable
                    data={websiteStats?.data}
                    meta={websiteStats?.meta}
                    controller={controller}
                    context={websiteStats?.context}
                    isLoading={websiteStatsQuery.isLoading}
                    onRefresh={websiteStatsQuery.refetch}
                />
            </Stack.Vertical>
        </Section>
    )
}
