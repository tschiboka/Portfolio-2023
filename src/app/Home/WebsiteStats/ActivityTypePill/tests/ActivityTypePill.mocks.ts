import type { PillColor } from '@common-ux'
import type { ActivityFeedContext, ActivityType } from '@common-types'

/** Every type the pill can carry, with the colour it must take. */
const types: { type: ActivityType; color: PillColor }[] = [
    { type: 'visit', color: 'success' },
    { type: 'like', color: 'orange' },
    { type: 'message', color: 'purple' },
    { type: 'error', color: 'error' },
]

/** The counts the legend reads. */
const summary: ActivityFeedContext = { visits: 2, likes: 0, messages: 1, errors: 0 }

export const ActivityTypePillMocks = { types, summary }
