import type { ActivityFeedContext, ActivityType } from '@api/app'
import type { PillColor } from '@common-ux'

export const ActivityTypePillConstants = {
    types: {
        visit: { color: 'success', summaryKey: 'visits' },
        like: { color: 'orange', summaryKey: 'likes' },
        message: { color: 'purple', summaryKey: 'messages' },
        error: { color: 'error', summaryKey: 'errors' },
    } satisfies Record<ActivityType, { color: PillColor; summaryKey: keyof ActivityFeedContext }>,
}
