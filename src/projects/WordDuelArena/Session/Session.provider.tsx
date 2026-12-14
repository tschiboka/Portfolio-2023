import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Storage } from '@common-utils'
import { SessionConstants } from './Session.constants'
import { SessionContext } from './Session.context'
import { SessionDefaults } from './Session.defaults'
import type { SessionProviderProps, DeviceIdStorage, WebSocketSessionState } from './Session.types'

/**
 * Holds the session state the socket writes and the device id that identifies this client; the game reads both through `SessionHooks`.
 *
 * @param props - the tree the provider wraps.
 * @returns the context provider, with the session the route named.
 * @throws when the route carries no `sessionId` param.
 */
export const SessionProvider = ({ children }: SessionProviderProps) => {
    const [sessionState, setSessionState] = useState<WebSocketSessionState>(SessionDefaults.state)

    const [deviceId] = useState(
        () => Storage.get<DeviceIdStorage>(SessionConstants.WDA_KEY)?.deviceId ?? '',
    )
    const { sessionId } = useParams()

    if (!sessionId) throw new Error('sessionId param is missing')

    return (
        <SessionContext.Provider
            value={{
                sessionId,
                deviceId,
                allowKeyboardInput: true,
                sessionState,
                setSessionState,
            }}
        >
            {children}
        </SessionContext.Provider>
    )
}
