import { DateTime } from '@common-utils'
import type { ApiFailure, ApiFailureEvent } from '@common-utils/Query'
import type { NotificationDraft } from '../NotificationContext.types'

const shortMs = DateTime.Units.Ms.fromSec(3)
const longMs = DateTime.Units.Ms.fromMin(2)
const errorMs = DateTime.Units.Ms.fromMin(1)

export const NotificationMocks = {
    shortMs,
    longMs,
    errorMs,
    oneSecondMs: DateTime.Units.Ms.fromSec(1),
    error: {
        variant: 'error',
        title: 'Something went wrong',
        message: 'Failed to load home',
    } as NotificationDraft,
    errorSecond: {
        variant: 'error',
        title: 'Something else went wrong',
        message: 'Failed to load settings',
    } as NotificationDraft,
    warning: {
        variant: 'warning',
        title: 'You appear to be offline',
        message: 'The request timed out',
        dismissAfterMs: shortMs,
    } as NotificationDraft,
    warningPersistent: {
        variant: 'warning',
        title: 'Still here',
        message: 'Waits for the reader',
        dismissAfterMs: null,
    } as NotificationDraft,
    success: {
        variant: 'success',
        title: 'Settings saved',
        message: 'PUT /api/settings completed',
    } as NotificationDraft,
    raisedKinds: ['unauthorized', 'forbidden', 'network', 'server', 'other'] as ApiFailure[],
    serverFailure: {
        kind: 'server',
        status: '500 Internal Server Error',
        message: 'CastError: Cast to ObjectId failed for value "home" at path "_id"',
    } as ApiFailureEvent,
    richFailure: {
        kind: 'server',
        message: 'Failed to read the sandbox answer',
        title: 'The sandbox refused',
        detail: 'CastError: Cast to ObjectId failed',
        data: { case: 'server' },
    } as ApiFailureEvent,
}
