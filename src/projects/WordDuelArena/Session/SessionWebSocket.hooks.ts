import { SessionWebSocketContext } from './SessionWebSocket.context'

/**
 * The socket context's one entry point, so a reader never reaches for the context itself.
 */
export const SessionWebSocketHooks = {
    useContext: SessionWebSocketContext.Use,
}
