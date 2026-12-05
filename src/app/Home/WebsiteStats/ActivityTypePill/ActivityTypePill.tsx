import { Pill } from '@common-ux'
import { ActivityTypePillConstants } from './ActivityTypePill.constants'
import type { ActivityType } from '@common-types'

/** One type, as a pill. */
export const ActivityTypePill = ({ type }: { type: ActivityType }) => (
    <Pill label={type} color={ActivityTypePillConstants.types[type].color} variant="outlined" />
)
