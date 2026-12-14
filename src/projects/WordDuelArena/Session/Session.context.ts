import { ContextBuilder, Functions } from '@common-utils'
import { SessionDefaults } from './Session.defaults'
import type { SessionContextType } from './Session.types'

/**
 * The open session: its id, the device that opened it, and the state the socket keeps up to date.
 *
 * @default no session, no device, the keyboard allowed, and `SessionDefaults.state`
 */
export const SessionContext = ContextBuilder.CreateContext<SessionContextType>('Session', {
    sessionId: '',
    deviceId: '',
    allowKeyboardInput: true,
    sessionState: SessionDefaults.state,
    setSessionState: Functions.noop,
})
