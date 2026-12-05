import { ActivityDetailsModalConstants } from './ActivityDetailsModal.constants'
import { ActivityDetailsModalDefaults } from './ActivityDetailsModal.defaults'
import type { ActivityType } from '@common-types'

/** The titled type's name, and the fallback for a row that carries no details of its own. */
const getTitle = (type: ActivityType) =>
    ActivityDetailsModalConstants.detailedTitles[type] ?? ActivityDetailsModalDefaults.title

/** The toned type's mode, and the neutral fallback. */
const getMode = (type: ActivityType) =>
    ActivityDetailsModalConstants.modes[type] ?? ActivityDetailsModalDefaults.mode

export const ActivityDetailsModalSelectors = { getTitle, getMode }
