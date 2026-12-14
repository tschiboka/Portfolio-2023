import { Pill } from '@common-ux'
import { ActivityTypePillConstants } from './ActivityTypePill.constants'
import type { ActivityType } from '@common-types'

/**
 * One activity type, drawn as a pill in the colour the types are keyed to.
 *
 * @param props - the type to draw.
 * @example
 * <ActivityTypePill type="visit" />
 */
export const ActivityTypePill = ({ type }: { type: ActivityType }) => (
    <Pill label={type} color={ActivityTypePillConstants.types[type].color} variant="outlined" />
)
