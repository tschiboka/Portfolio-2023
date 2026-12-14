import { Icon } from '@common-ux'
import { DataSection, Header, Signature } from './components'
import { BreakdownPreviewConstants } from './BreakdownPreview.constants'
import { BreakdownPreviewStyles } from './BreakdownPreview.styles'
import type { BreakdownPreviewProps } from './BreakdownPreview.types'

/**
 * An exact 1:1 preview of the daily breakdown email, so its HTML can be checked before sending.
 *
 * Mirrors `server/cron/emails/breakdown/breakdown.utils.ts` and `createMessage` in `breakdown.ts`;
 * a change to either template must be made in both.
 *
 * @param props - the breakdown the preview is drawn from.
 * @example
 * <BreakdownPreview breakdown={breakdown} />
 */
export const BreakdownPreview = ({ breakdown }: BreakdownPreviewProps) => (
    <div className="bp-shell" style={BreakdownPreviewStyles.shell}>
        <style>{BreakdownPreviewStyles.responsiveOverrides}</style>
        <div style={BreakdownPreviewStyles.card}>
            <Header />
            <div className="bp-body" style={BreakdownPreviewStyles.body}>
                <DataSection
                    title="Visits"
                    data={breakdown.visits}
                    icon={
                        <Icon
                            name="eye"
                            size={BreakdownPreviewConstants.icon.section.size}
                            color={BreakdownPreviewConstants.icon.section.color}
                            style={BreakdownPreviewStyles.section.icon}
                        />
                    }
                />
                <hr style={BreakdownPreviewStyles.divider} />
                <DataSection
                    title="Likes"
                    data={breakdown.likes}
                    icon={
                        <Icon
                            name="heart"
                            size={BreakdownPreviewConstants.icon.section.size}
                            color={BreakdownPreviewConstants.icon.section.color}
                            style={BreakdownPreviewStyles.section.icon}
                        />
                    }
                />
                <Signature />
            </div>
        </div>
    </div>
)
