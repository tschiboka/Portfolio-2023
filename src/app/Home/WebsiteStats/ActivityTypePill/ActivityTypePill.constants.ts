import type { PillColor } from '@common-ux'
import type { ActivityFeedContext, ActivityType } from '@common-types'

/** Each type's pill colour, and the count the legend reads for it. */
const types: Record<ActivityType, { color: PillColor; summaryKey: keyof ActivityFeedContext }> = {
    visit: { color: 'success', summaryKey: 'visits' },
    like: { color: 'orange', summaryKey: 'likes' },
    message: { color: 'purple', summaryKey: 'messages' },
    error: { color: 'error', summaryKey: 'errors' },
}

export const ActivityTypePillConstants = { types }
