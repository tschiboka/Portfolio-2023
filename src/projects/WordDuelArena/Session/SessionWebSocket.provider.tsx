import useWebSocket from 'react-use-websocket'
import { useState } from 'react'
import { isString } from '@common-utils'
import { ApiPaths } from '@projects/WordDuelArena/common'
import { SessionHooks } from './Session.hooks'
import { SessionWebSocketContext } from './SessionWebSocket.context'
import type { Nullable } from '@common-utils'
import type {
    SessionWebSocketProviderProps,
    WebSocketRequest,
    WebSocketResponse,
} from './Session.types'

/**
 * Holds the socket that carries the session: its url, its last message and the reason it failed; the game reads it through `SessionWebSocketHooks`.
 *
 * @param props - the tree the provider wraps.
 * @returns the context provider, wired to the session's websocket.
 */
export const SessionWebSocketProvider = ({ children }: SessionWebSocketProviderProps) => {
    const { sessionId, deviceId, setSessionState } = SessionHooks.useContext()
    const [wsUrl, setWsUrl] = useState<Nullable<string>>(null)
    const [errorMessage, setErrorMessage] = useState<Nullable<string>>(null)

    const targetUrl =
        sessionId && deviceId
            ? ApiPaths.getWSPath({
                  path: ApiPaths.SESSION,
                  query: { sessionId, deviceId },
              })
            : null

    const connect = () => {
        if (targetUrl && !wsUrl) {
            setWsUrl(targetUrl)
            setErrorMessage(null) // clear old errors when reconnecting
        }
    }

    const { sendJsonMessage, lastJsonMessage, readyState } = useWebSocket<WebSocketResponse>(
        wsUrl,
        {
            shouldReconnect: () => false,
            share: false,
            onMessage: (event) => {
                if (!isString(event.data)) return

                const data = JSON.parse(event.data) as WebSocketResponse
                if (data.type === 'error') setErrorMessage(data.message ?? 'Unknown error')
                else if (data.type === 'state_update' && data.payload) {
                    setSessionState?.(data.payload)
                    setErrorMessage(null)
                }
            },
        },
    )

    const send = (msg: WebSocketRequest) => sendJsonMessage(msg)

    return (
        <SessionWebSocketContext.Provider
            value={{
                send,
                lastState: lastJsonMessage,
                readyState,
                connect,
                errorMessage,
            }}
        >
            {children}
        </SessionWebSocketContext.Provider>
    )
}
