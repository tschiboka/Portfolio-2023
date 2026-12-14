/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { SessionHeaderSelectors } from '../SessionHeader.selectors'
import { SessionHooks } from '../../Session.hooks'

/**
 * The bar that splits between the players by the points they hold.
 *
 * @example
 * <MomentumBar />
 */
export const MomentumBar = () => {
    const { sessionState } = SessionHooks.useContext()
    if (!sessionState) return null

    const headerInfo = SessionHeaderSelectors.getHeaderInfo({ sessionState })
    const playerPercentage = headerInfo?.player.percentage || 50
    const opponentPercentage = headerInfo?.opponent.percentage || 50

    return (
        <div className="momentum-bar">
            <div
                className="momentum-bar-fill player"
                style={{ width: `${playerPercentage}%` }}
            ></div>
            <div
                className="momentum-bar-fill opponent"
                style={{ width: `${opponentPercentage}%` }}
            ></div>
        </div>
    )
}
