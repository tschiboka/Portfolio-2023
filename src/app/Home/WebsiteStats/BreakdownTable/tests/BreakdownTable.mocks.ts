import { Paths } from '@common-utils'
import { MockBuilder, TestMocks } from '@common-mocks'
import type {
    ActivityErrorDetails,
    ActivityEvent,
    ActivityMessageDetails,
    GetActivityFeedResponse,
} from '@common-types'
import type { BreakdownParamsInput } from '../BreakdownTable.types'

const tableState = MockBuilder<BreakdownParamsInput>({
    filters: { path: Paths.Client.Portfolio.Article.Maybe, type: 'message' },
    sorting: { column: 'datetime', direction: 'desc' },
    pagination: { pageNumber: 1, pageSize: 10 },
})

const messageDetails: ActivityMessageDetails = {
    name: TestMocks.userFullName,
    email: TestMocks.userEmail,
    phone: null,
    message: TestMocks.message,
    isRead: false,
}

const errorDetails: ActivityErrorDetails = {
    name: 'FeedError',
    message: TestMocks.message,
    stack: 'at Activity.spec',
}

const visitRow = MockBuilder<ActivityEvent>({
    id: TestMocks.activityId,
    datetime: TestMocks.createdAt,
    path: Paths.Client.Portfolio.Article.Maybe,
    type: 'visit',
    details: undefined,
})

const messageRow = MockBuilder<ActivityEvent>({
    id: TestMocks.activityId,
    datetime: TestMocks.createdAt,
    path: Paths.Client.Portfolio.Article.Maybe,
    type: 'message',
    details: JSON.stringify(messageDetails),
})

const errorRow = MockBuilder<ActivityEvent>({
    id: TestMocks.activityId,
    datetime: TestMocks.createdAt,
    path: `error/${errorDetails.name}`,
    type: 'error',
    details: JSON.stringify(errorDetails),
})

const messageFeed = MockBuilder<GetActivityFeedResponse>({
    data: [messageRow.build()],
    meta: { totalItems: 1, totalPages: 1, pageNumber: 1 },
    context: { visits: 0, likes: 0, messages: 1, errors: 0 },
})

export const BreakdownTableMocks = {
    tableState,
    messageDetails,
    errorDetails,
    visitRow,
    messageRow,
    errorRow,
    messageFeed,
}
