/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { SessionProvider } from './Session.provider'
import { SessionScreen } from './components'
import { SessionWebSocketProvider } from './SessionWebSocket.provider'
import './Sessions.styles.css'

/**
 * The session route: the session and socket providers, with the game inside them.
 *
 * @example
 * <Session />
 */
export const Session = () => (
    <SessionProvider>
        <SessionWebSocketProvider>
            <SessionScreen />
        </SessionWebSocketProvider>
    </SessionProvider>
)
