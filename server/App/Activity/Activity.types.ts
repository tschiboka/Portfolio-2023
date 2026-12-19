import type { ActivityEventResource, GetActivityFeedRequest } from '@api/app'
import type { Defined } from '@common-utils'

/** A feed row for a message, with the message's own payload. */
export type ActivityMessageEvent = Extract<ActivityEventResource, { type: 'message' }>

/** A feed row for a logged error, with its stack. */
export type ActivityErrorEvent = Extract<ActivityEventResource, { type: 'error' }>

/** The query parts of GET /api/activity/admin. */
export type GetActivityFeedQuery = Defined<GetActivityFeedRequest['query']>
