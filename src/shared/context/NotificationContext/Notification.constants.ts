import { ClientMessage, DateTime } from '@common-utils'
import type { ToastVariant } from '@common-ux/Toast'
import type { Nullable } from '@common-utils/Generics'
import type { ApiFailure } from '@common-utils/Query'
import type { NotificationFace } from './NotificationContext.types'

/** How long each variant is given, and how each kind of failure reads when it is raised unasked. */
export const NotificationConstants: {
    dismissAfterMs: Record<ToastVariant, Nullable<number>>
    failureFaces: Record<ApiFailure, NotificationFace>
} = {
    dismissAfterMs: {
        error: DateTime.Units.Ms.fromMin(1),
        warning: DateTime.Units.Ms.fromSec(30),
        info: DateTime.Units.Ms.fromSec(30),
        success: DateTime.Units.Ms.fromSec(30),
    },
    failureFaces: {
        unauthorized: {
            variant: 'error',
            title: ClientMessage.Network.SessionExpired(),
            message: ClientMessage.Network.TryAgainLater(),
            kind: 'UNAUTHORIZED',
        },
        forbidden: {
            variant: 'warning',
            title: ClientMessage.Network.Unauthorised(),
            message: ClientMessage.Network.TryAgainLater(),
            kind: 'FORBIDDEN',
        },
        network: {
            variant: 'warning',
            title: ClientMessage.Network.Offline(),
            message: ClientMessage.Network.TryAgain(),
            kind: 'NETWORK',
        },
        server: {
            variant: 'error',
            title: ClientMessage.Network.Generic(),
            message: ClientMessage.Network.TryAgainLater(),
            kind: 'SERVER',
        },
        // A refusal the request itself asked for - bad credentials, bad fields - unless the caller
        // shows it another way, which is what `skipToast` on the request says.
        other: {
            variant: 'error',
            title: ClientMessage.Network.Generic(),
            message: ClientMessage.Network.TryAgain(),
            kind: 'REQUEST',
        },
    },
}
