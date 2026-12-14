import { DateTime } from '@common-utils'
import { ToastConstants } from '../Toast.constants'
import type { ToastProps } from '../Toast.types'

const kindLabel = 'SERVER'
const statusLabel = '500 Internal Server Error'
const detailText = 'CastError: Cast to ObjectId failed for value "home" at path "_id"'
const countdownMs = DateTime.Units.Ms.fromSec(30)
const shortMs = DateTime.Units.Ms.fromSec(3)

export const ToastMocks = {
    kindLabel,
    statusLabel,
    detailText,
    countdownLabel: ToastConstants.labels.countdown(DateTime.Units.Ms.toSec(countdownMs)),
    shortMs: shortMs,
    shortLabel: ToastConstants.labels.countdown(DateTime.Units.Ms.toSec(shortMs)),
    tickedLabel: ToastConstants.labels.countdown(DateTime.Units.Ms.toSec(shortMs) - 1),
    oneSecondMs: DateTime.Units.Ms.fromSec(1),
    timed: {
        variant: 'error',
        title: 'Something went wrong',
        message: 'Failed to load home',
        kind: kindLabel,
        status: statusLabel,
        detail: detailText,
        dismissAfterMs: countdownMs,
    } as ToastProps,
    persistent: {
        variant: 'success',
        title: 'Settings saved',
        message: 'PUT /api/settings completed',
        kind: 'OK',
        status: '200 OK',
    } as ToastProps,
    plain: {
        title: 'Notice',
        message: 'A plain message',
    } as ToastProps,
    kindOnly: {
        title: 'Refused',
        message: 'GET /api/settings refused',
        kind: kindLabel,
    } as ToastProps,
    detailOnly: {
        title: 'Unopenable',
        message: 'A message whose answer is always shown',
        detail: detailText,
    } as ToastProps,
}
