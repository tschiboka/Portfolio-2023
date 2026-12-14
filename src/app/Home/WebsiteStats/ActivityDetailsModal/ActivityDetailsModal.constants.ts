import type { PopupMode } from '@common-ux'
import type { ActivityType } from '@common-types'

export const ActivityDetailsModalConstants = {
    detailedTitles: {
        message: 'Message Details',
        error: 'Error Details',
    } as Partial<Record<ActivityType, string>>,
    modes: {
        error: 'danger',
    } as Partial<Record<ActivityType, PopupMode>>,
}
