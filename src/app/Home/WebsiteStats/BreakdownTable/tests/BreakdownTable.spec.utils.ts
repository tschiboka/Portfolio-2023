import { BreakdownTableMocks } from './BreakdownTable.mocks'
import { BreakdownTableActions } from '../BreakdownTable.actions'
import { WebsiteStatsMockHandlers } from '../../tests/WebsiteStats.mockHandlers'
import type { GetActivityFeedResponse } from '@api/app'
import type { MockBuilderType } from '@common-mocks'
import type { BreakdownRow } from '../BreakdownTable.types'

/** The handler set every case here answers with: a feed of one message row. */
const handlers = [
    WebsiteStatsMockHandlers.Get.updateResponse(() => BreakdownTableMocks.messageFeed),
]

/**
 * A handler set answering the feed with the given mock.
 *
 * @param feed - the feed the handler answers with.
 * @returns the handler set, ready for the harness.
 */
const getFeedHandlers = (feed: MockBuilderType<GetActivityFeedResponse>) => [
    WebsiteStatsMockHandlers.Get.updateResponse(() => feed),
]

/**
 * The cell metadata the table hands an action for one row.
 *
 * @param row - the row the action is offered on.
 * @returns the metadata, shaped as the table builds it.
 */
const getCellMeta = (row: BreakdownRow) => ({ cell: row.type, index: 0, row, data: [row] })

/**
 * The details action, and the setter it hands the row to.
 *
 * @returns the action and the setter spy.
 */
const createDetailsAction = () => {
    const setDetailRow = vi.fn()
    const [action] = BreakdownTableActions(setDetailRow)

    return { action, setDetailRow }
}

export const BreakdownTableTestUtils = {
    handlers,
    getFeedHandlers,
    getCellMeta,
    createDetailsAction,
}
