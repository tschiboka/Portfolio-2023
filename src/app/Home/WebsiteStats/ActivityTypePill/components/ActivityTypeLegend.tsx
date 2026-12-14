import { isDefined } from '@common-utils'
import { Inline, Pill } from '@common-ux'
import { ActivityTypePillConstants } from '../ActivityTypePill.constants'
import type { ActivityFeedContext } from '@common-types'
import '../ActivityTypePill.scss'

type ActivityTypeLegendProps = {
    summary?: ActivityFeedContext
}

/**
 * Every activity type as a pill, with its count where the feed reports one.
 *
 * @param props - the summary the counts are read from, where there is one.
 * @example
 * <ActivityTypeLegend summary={summary} />
 */
export const ActivityTypeLegend = ({ summary }: ActivityTypeLegendProps) => (
    <Inline gap="12" wrap className="ActivityTypeLegend">
        {Object.entries(ActivityTypePillConstants.types).map(([type, { color, summaryKey }]) => {
            const count = summary ? summary[summaryKey] : undefined
            const label = isDefined(count) ? `${type} (${count})` : type
            return <Pill key={type} label={label} color={color} variant="outlined" />
        })}
    </Inline>
)
