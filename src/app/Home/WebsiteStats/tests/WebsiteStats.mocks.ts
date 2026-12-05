import { MockBuilder, TestMocks } from '@common-mocks'
import { ErrorResponse, Paths } from '@common-utils'
import type { ActivityEvent, GetActivityFeedResponse } from '@common-types'

const activityEvent = MockBuilder<ActivityEvent>({
    id: TestMocks.activityId,
    datetime: TestMocks.createdAt,
    path: Paths.Client.Portfolio.Home,
    type: 'visit',
    details: undefined,
})

const activityFeed = MockBuilder<GetActivityFeedResponse>({
    data: [activityEvent.build()],
    meta: { totalItems: 1, totalPages: 1, pageNumber: 1 },
    context: { visits: 1, likes: 0, messages: 0, errors: 0 },
})

const emptyActivityFeed = MockBuilder<GetActivityFeedResponse>({
    data: [],
    meta: { totalItems: 0, totalPages: 0, pageNumber: 1 },
    context: { visits: 0, likes: 0, messages: 0, errors: 0 },
})

const activityFeedRejected = MockBuilder<ErrorResponse>({ message: TestMocks.message })

export const WebsiteStatsMocks = {
    activityEvent,
    activityFeed,
    activityFeedRejected,
    emptyActivityFeed,
}
