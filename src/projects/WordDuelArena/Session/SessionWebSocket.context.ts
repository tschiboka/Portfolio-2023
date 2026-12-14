import { ContextBuilder, Functions } from '@common-utils'
import type { WebSocketContextType } from './Session.types'

/**
 * The socket's connection: what it last said, whether it is open, why it failed, and the two calls that reach it.
 *
 * @default closed, no last state, no error, and no-op `connect` and `send`
 */
export const SessionWebSocketContext = ContextBuilder.CreateContext<WebSocketContextType>(
    'SessionWebSocket',
    {
        readyState: 0,
        errorMessage: null,
        connect: Functions.noop,
        send: Functions.noop,
    },
)
