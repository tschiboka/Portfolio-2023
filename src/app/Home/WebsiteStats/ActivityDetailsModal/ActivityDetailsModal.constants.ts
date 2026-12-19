import type { ActivityType } from '@api/app'
import type { PopupMode } from '@common-ux'

export const ActivityDetailsModalConstants = {
    detailedTitles: {
        message: 'Message Details',
        error: 'Error Details',
    } as Partial<Record<ActivityType, string>>,
    modes: {
        error: 'danger',
    } as Partial<Record<ActivityType, PopupMode>>,
}
