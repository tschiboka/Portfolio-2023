import { HttpStatus } from '@common-utils'
import { TestMocks } from '@common-mocks'
import { WebsiteStatsHarness } from './WebsiteStats.harness'
import { WebsiteStatsMocks } from './WebsiteStats.mocks'
import { WebsiteStatsMockHandlers } from './WebsiteStats.mockHandlers'

describe('WebsiteStats', () => {
    describe('Activity feed', () => {
        it('should render the table inside the stats section', async () => {
            const { Expect, Wait } = WebsiteStatsHarness.Render()

            await Wait.table()

            Expect.visible.statsRegion()
            Expect.visible.table()
        })

        it('should show the server message when the feed is rejected', async () => {
            const { Expect, Wait } = WebsiteStatsHarness.Render({
                handlers: [
                    WebsiteStatsMockHandlers.Get.reject(
                        HttpStatus.BAD_REQUEST,
                        WebsiteStatsMocks.activityFeedRejected,
                    ),
                ],
            })

            await Wait.errorMessage()

            Expect.text.errorMessage(TestMocks.message)
        })

        it('should show no alert once the feed is answered', async () => {
            const { Expect, Wait } = WebsiteStatsHarness.Render()

            await Wait.table()
            Expect.absent.errorMessage()
        })

        it('should report an empty feed when nothing happened', async () => {
            const { Expect, Wait } = WebsiteStatsHarness.Render({
                handlers: [
                    WebsiteStatsMockHandlers.Get.updateResponse(
                        () => WebsiteStatsMocks.emptyActivityFeed,
                    ),
                ],
            })

            await Wait.emptyState()
            Expect.text.emptyState('No data')
        })
    })

    describe('Refresh', () =>
        it('should request the feed a second time when the table is refreshed', async () => {
            const { Do, Wait } = WebsiteStatsHarness.Render()

            await Wait.table()
            await Do.refresh()

            expect(WebsiteStatsMockHandlers.Get.callCount()).toBe(2)
        }))
})
