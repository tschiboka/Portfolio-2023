/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { SessionHeaderSelectors } from '../SessionHeader.selectors'
import { SessionHooks } from '../../Session.hooks'
import { CheckMark, Coin } from '../../../common/components'

/**
 * The points and solved-word counts each player holds.
 *
 * @example
 * <Info />
 */
export const Info = () => {
    const { sessionState } = SessionHooks.useContext()
    if (!sessionState?.players || !sessionState.role) return null

    const headerInfo = SessionHeaderSelectors.getHeaderInfo({ sessionState })
    if (!headerInfo) return null

    const playerWords = headerInfo.player.targetWords + headerInfo.player.extraWords
    const opponentWords = headerInfo.opponent.targetWords + headerInfo.opponent.extraWords

    return (
        <div className="session-player-info">
            <div className="session-header-names">
                <div>You</div>
                <div>Opponent</div>
            </div>
            <div className="session-header-score">
                <div className="player-score">
                    <div className="player-points">
                        <span>{headerInfo.player.points}</span>
                    </div>
                    <div className="player-words">{playerWords}</div>
                </div>
                <div className="session-header-icons">
                    <div>
                        <Coin />
                    </div>
                    <div>
                        <CheckMark />
                    </div>
                </div>
                <div className="opponent-score">
                    <div className="opponent-points">
                        <span>{headerInfo.opponent.points}</span>
                    </div>
                    <div className="opponent-words">{opponentWords}</div>
                </div>
            </div>
        </div>
    )
}
