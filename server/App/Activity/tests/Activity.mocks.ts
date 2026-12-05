import { DateTime } from '@common-utils'
import { MockBuilder, TestMocks } from '@common-mocks'
import type { IVisit } from '../../Visit'
import type { ILike } from '../../Like'
import type { IMessage } from '../../Message'
import type { ILog } from '../../Log'

const base = new Date(TestMocks.createdAt)
const dayMs = DateTime.Units.Ms.fromDay(1)

/** A visit — the oldest row in the feed. */
const visit = MockBuilder<Partial<IVisit>>({
    path: '/blog',
    visitDate: base,
})

/** A like — an hour after the visit. */
const like = MockBuilder<Partial<ILike>>({
    path: '/projects',
    likeDate: new Date(base.getTime() + DateTime.Units.Ms.fromHour(1)),
})

/** A message — two hours after the visit. */
const message = MockBuilder<Partial<IMessage>>({
    name: TestMocks.userFullName,
    email: TestMocks.userEmail,
    phone: undefined,
    message: TestMocks.message,
    date: new Date(base.getTime() + DateTime.Units.Ms.fromHour(2)),
    isRead: false,
})

/** An error log — the newest row in the feed. */
const log = MockBuilder<Partial<ILog>>({
    timestamp: new Date(base.getTime() + dayMs).toISOString(),
    name: 'FeedError',
    message: TestMocks.message,
    stack: 'Activity.spec',
})

/** The instants the feed is arranged around; `later` sits outside the base day. */
const dates = {
    base,
    day: TestMocks.createdAt.split('T')[0],
    later: new Date(base.getTime() + dayMs * 2),
}

export const ActivityMocks = { visit, like, message, log, dates }
