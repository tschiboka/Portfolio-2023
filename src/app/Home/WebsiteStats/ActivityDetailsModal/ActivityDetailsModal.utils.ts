import { isDefined, Objects } from '@common-utils'
import { ActivityDetailsModalConstants } from './ActivityDetailsModal.constants'
import type { ActivityErrorDetails, ActivityMessageDetails, ActivityType } from '@common-types'
import type { BreakdownRow } from '../BreakdownTable'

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
const getMessageDetails = (row: BreakdownRow) =>
    row.type === 'message' ? Objects.tryParse<ActivityMessageDetails>(row.details) : undefined

/**
 * The payload an error row carries.
 *
 * @param row - the feed row.
 * @returns the payload, and nothing for any other row.
 */
const getErrorDetails = (row: BreakdownRow) =>
    row.type === 'error' ? Objects.tryParse<ActivityErrorDetails>(row.details) : undefined

export const ActivityDetailsModalUtils = { hasDetails, getMessageDetails, getErrorDetails }
