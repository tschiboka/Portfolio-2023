import { ActivityDetailsModalConstants } from './ActivityDetailsModal.constants'
import { ActivityDetailsModalDefaults } from './ActivityDetailsModal.defaults'
import type { ActivityType } from '@common-types'

/**
 * The title a type is shown under.
 *
 * @param type - the activity's type.
 * @returns that type's title, or the fallback a row with none takes.
 */
const getTitle = (type: ActivityType) =>
    ActivityDetailsModalConstants.detailedTitles[type] ?? ActivityDetailsModalDefaults.title

/**
 * The tone a type's header is coloured by.
 *
 * @param type - the activity's type.
 * @returns that type's mode, or the neutral fallback.
 */
const getMode = (type: ActivityType) =>
    ActivityDetailsModalConstants.modes[type] ?? ActivityDetailsModalDefaults.mode

export const ActivityDetailsModalSelectors = { getTitle, getMode }
