import { BreakdownTableMocks } from './BreakdownTable.mocks'
import { WebsiteStatsMockHandlers } from '../../tests/WebsiteStats.mockHandlers'

/** The handler set every case here answers with: a feed of one message row. */
const handlers = [
    WebsiteStatsMockHandlers.Get.updateResponse(() => BreakdownTableMocks.messageFeed),
]

export const BreakdownTableTestUtils = { handlers }
