import type { PopupMode } from '@common-ux'
import type { ActivityType } from '@common-types'

/** The types whose rows carry details, and the title each gives the dialogue. */
const detailedTitles: Partial<Record<ActivityType, string>> = {
    message: 'Message Details',
    error: 'Error Details',
}

/** The tone a row's type gives it: only an error reads as a failure. */
const modes: Partial<Record<ActivityType, PopupMode>> = {
    error: 'danger',
}

export const ActivityDetailsModalConstants = { detailedTitles, modes }
