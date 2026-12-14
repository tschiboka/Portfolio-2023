/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { SessionHeaderSelectors } from '../SessionHeader.selectors'
import { SessionHooks } from '../../Session.hooks'
import { LastWordAttempt } from '../../Session.types'

type AttemptWordProps = {
    attempt?: LastWordAttempt
}

/**
 * The letters of one player's last attempt, each coloured by what it was.
 *
 * @param props - the attempt to show, where there was one.
 * @example
 * <AttemptWord attempt={lastAttempt} />
 */
export const AttemptWord = ({ attempt }: AttemptWordProps) => {
    const { sessionState } = SessionHooks.useContext()
    if (!sessionState?.role) return null

    return (
        attempt &&
        attempt.word.split('').map((char, index) => (
            <div
                className={SessionHeaderSelectors.getCharClass({
                    attempt,
                    sessionState,
                })}
                key={index}
            >
                {char}
            </div>
        ))
    )
}
