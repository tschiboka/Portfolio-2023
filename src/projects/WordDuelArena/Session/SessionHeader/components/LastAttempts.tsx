/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { AttemptWord } from './AttemptWord'
import { SessionHeaderSelectors } from '../SessionHeader.selectors'
import { SessionHooks } from '../../Session.hooks'

/**
 * Both players' last attempts, side by side.
 *
 * @example
 * <LastAttempts />
 */
export const LastAttempts = () => {
    const { sessionState } = SessionHooks.useContext()
    if (!sessionState?.role) return null

    const lastAttempt = SessionHeaderSelectors.getLastAttempt(sessionState)

    return (
        <div className="last-attempt">
            <div className="player-last-attempt">
                <AttemptWord attempt={lastAttempt.player} />
            </div>
            <div className="opponent-last-attempt">
                <AttemptWord attempt={lastAttempt.opponent} />
            </div>
        </div>
    )
}
