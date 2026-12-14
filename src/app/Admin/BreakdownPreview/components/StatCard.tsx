import { BreakdownPreviewStyles } from '../BreakdownPreview.styles'
import type { Option } from '@common-utils'

/**
 * One figure of a section, as the email draws it: a label over its count.
 *
 * @param props - the figure's label and its value.
 * @example
 * <StatCard label="Today" value={42} />
 */
export const StatCard = ({ label, value }: Option<number>) => (
    <div style={BreakdownPreviewStyles.stat.card}>
        <div style={BreakdownPreviewStyles.stat.label}>{label}</div>
        <div className="bp-stat-value" style={BreakdownPreviewStyles.stat.value}>
            {value}
        </div>
    </div>
)
