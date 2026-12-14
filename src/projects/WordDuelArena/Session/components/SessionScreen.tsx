/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { BrowserHooks } from '@common-utils'
import { SessionGame } from '../SessionGame'

/**
 * The session screen: the game, inside the full-screen frame whose ref it owns.
 *
 * @example
 * <SessionScreen />
 */
export const SessionScreen = () => {
    const { ref, enterFullScreen, isFullscreen } = BrowserHooks.useFullScreen<HTMLDivElement>()

    return (
        <div className="session" ref={ref}>
            <div className="app">
                <SessionGame enterFullScreen={enterFullScreen} isFullscreen={isFullscreen} />
            </div>
        </div>
    )
}
