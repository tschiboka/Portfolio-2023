import { isDefined } from '@common-utils'
import { ActivityDetailsModalConstants } from './ActivityDetailsModal.constants'
import type { ActivityEventResource, ActivityType } from '@api/app'

/**
 * Whether a row's type carries something the dialogue can show.
 *
 * @param type - the activity's type.
 * @returns whether it has details to open.
 */
const hasDetails = (type: ActivityType) =>
    isDefined(ActivityDetailsModalConstants.detailedTitles[type])

/**
 * The payload a message row carries.
 *
 * @param row - the feed row.
 * @returns the payload, and nothing for any other row.
 */
const getMessageDetails = (row: ActivityEventResource) =>
    row.type === 'message' ? row.details : undefined

/**
 * The payload an error row carries.
 *
 * @param row - the feed row.
 * @returns the payload, and nothing for any other row.
 */
const getErrorDetails = (row: ActivityEventResource) =>
    row.type === 'error' ? row.details : undefined

export const ActivityDetailsModalUtils = { hasDetails, getMessageDetails, getErrorDetails }
