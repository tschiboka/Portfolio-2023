import type { ToastVariant } from '@common-ux'
import type { NotificationDraft } from '@shared-context'
import type {
    ToastPillCase,
    ToastPropRow,
    ToastRaiseCase,
    ToastSandboxCase,
    ToastVariantCase,
} from './Toasts.types'

export const ToastsData: {
    variants: ToastVariant[]
    variantCases: ToastVariantCase[]
    pillCases: ToastPillCase[]
    raiseCases: ToastRaiseCase[]
    sandboxCases: ToastSandboxCase[]
    errorPair: { first: NotificationDraft; second: NotificationDraft }
    itemProps: ToastPropRow[]
    stackProps: ToastPropRow[]
    notificationProps: ToastPropRow[]
    queueProps: ToastPropRow[]
} = {
    variants: ['error', 'warning', 'info', 'success'],
    variantCases: [
        {
            variant: 'error',
            title: 'Something went wrong',
            message: 'Failed to load home.',
        },
        {
            variant: 'warning',
            title: 'Connection lost',
            message: 'Trying again, so hold on.',
        },
        {
            variant: 'info',
            title: 'Not allowed',
            message: 'GET /api/settings refused.',
        },
        {
            variant: 'success',
            title: 'Saved',
            message: 'PUT /api/settings completed.',
        },
    ],
    pillCases: [
        {
            key: 'none',
            title: 'No pills',
            message: 'The title and the message alone.',
        },
        {
            key: 'kind',
            title: 'Kind alone',
            message: 'What failed, in the one category colour every kind pill wears.',
            kind: 'NETWORK',
        },
        {
            key: 'status',
            title: 'Status alone',
            message: 'The answer as the server worded it.',
            status: '503 Service Unavailable',
        },
        {
            key: 'both',
            title: 'Kind and status',
            message: 'What failed, and what came back.',
            kind: 'SERVER',
            status: '500 Internal Server Error',
        },
    ],
    raiseCases: [
        {
            label: 'Error',
            notification: {
                variant: 'error',
                title: 'Something went wrong',
                message: 'Failed to load home',
                kind: 'SERVER',
                status: '500 Internal Server Error',
                detail: 'CastError: Cast to ObjectId failed for value "home" at path "_id"',
            },
        },
        {
            label: 'Warning',
            notification: {
                variant: 'warning',
                title: 'Connection lost',
                message: 'Trying again, so hold on.',
                kind: 'NETWORK',
                status: 'No response',
            },
        },
        {
            label: 'Info',
            notification: {
                variant: 'info',
                title: 'Not allowed',
                message: 'GET /api/settings refused',
                kind: 'FORBIDDEN',
                status: '403 Forbidden',
            },
        },
        {
            label: 'Success',
            notification: {
                variant: 'success',
                title: 'Saved',
                message: 'PUT /api/settings completed',
                kind: 'OK',
                status: '200 OK',
            },
        },
        {
            label: 'Wait for the reader',
            notification: {
                variant: 'warning',
                title: 'Still working',
                message: 'This one carries no countdown, so it stays until it is closed.',
                dismissAfterMs: null,
            },
        },
    ],
    sandboxCases: [
        {
            label: 'Success',
            route: 'success',
            note: 'Answers 200. Nothing is raised, because nothing failed.',
        },
        {
            label: 'Bad request',
            route: 'bad-request',
            note: 'Answers 400. An error, unless the request asked to be left alone: Login does, and shows it in the form.',
        },
        {
            label: 'Invalid request',
            route: 'invalid-request',
            note: "Answers 400. The validator's shape: a title, the long answer and the field errors in data.",
        },
        {
            label: 'Forbidden',
            route: 'forbidden',
            note: 'Answers 403. A warning, because the session is fine and the permission is not.',
        },
        {
            label: 'Server error',
            route: 'server',
            note: "Answers 500. An error carrying the server's title, long answer and data.",
        },
        {
            label: 'No answer',
            route: 'network',
            note: 'The server cuts the socket. A warning: the network failed, not the request.',
        },
        {
            label: 'Unauthorised',
            route: 'unauthorized',
            note: 'Answers 401. The session ends and Login says why; the toast rides over both.',
        },
    ],
    errorPair: {
        first: {
            variant: 'error',
            title: 'First error',
            message: 'Raised first, and still on screen.',
            kind: 'SERVER',
            status: '500 Internal Server Error',
        },
        second: {
            variant: 'error',
            title: 'Second error',
            message: 'Raised second, and stacked under the first.',
            kind: 'NETWORK',
            status: 'No response',
        },
    },
    itemProps: [
        {
            name: 'title',
            type: 'string',
            defaultValue: '—',
            description: 'The line the reader sees first, above the message.',
        },
        {
            name: 'message',
            type: 'string',
            defaultValue: '—',
            description: 'The body, drawn under the title.',
        },
        {
            name: 'variant',
            type: 'ToastVariant',
            defaultValue: "'error'",
            description: 'Picks the icon, the colour and the lifetime the queue gives it.',
        },
        {
            name: 'kind',
            type: 'string',
            defaultValue: '—',
            description: 'What kind of failure this is, drawn as a pill.',
        },
        {
            name: 'status',
            type: 'string',
            defaultValue: '—',
            description: "The answer behind the failure, already worded, in the variant's colour.",
        },
        {
            name: 'detail',
            type: 'string',
            defaultValue: '—',
            description: 'The answer itself, shown only while the toast is open.',
        },
        {
            name: 'dismissAfterMs',
            type: 'number',
            defaultValue: '—',
            description: 'How long it stays; omitted, it waits for the reader.',
        },
        {
            name: 'isExpanded',
            type: 'boolean',
            defaultValue: 'true',
            description: 'Whether the reader has opened it, which shows the pills and the detail.',
        },
        {
            name: 'onToggle',
            type: 'VoidFunction',
            defaultValue: '—',
            description: 'Opens and closes the detail; without it, the detail is always shown.',
        },
        {
            name: 'onPause',
            type: 'VoidFunction',
            defaultValue: '—',
            description: 'Called on hover or focus, so the owner holds its own timer too.',
        },
        {
            name: 'onResume',
            type: 'VoidFunction',
            defaultValue: '—',
            description: 'Called when the reader leaves, restarting what onPause held.',
        },
        {
            name: 'actions',
            type: 'ReactNode',
            defaultValue: '—',
            description: 'Buttons the toast carries, drawn under the message.',
        },
        {
            name: 'onDismiss',
            type: 'VoidFunction',
            defaultValue: '—',
            description: 'Clears the toast; without it, no close button is drawn.',
        },
    ],
    stackProps: [
        {
            name: 'children',
            type: 'ReactNode',
            defaultValue: '—',
            description: 'The toasts to draw, one above the other in the corner.',
        },
    ],
    notificationProps: [
        {
            name: 'variant',
            type: 'ToastVariant',
            defaultValue: '—',
            description: 'How it reads, and the lifetime the queue gives it.',
        },
        {
            name: 'title',
            type: 'string',
            defaultValue: '—',
            description: 'The line the reader sees first.',
        },
        {
            name: 'message',
            type: 'string',
            defaultValue: '—',
            description: 'The body under the title.',
        },
        {
            name: 'kind',
            type: 'string',
            defaultValue: '—',
            description: 'What kind of failure this is.',
        },
        {
            name: 'status',
            type: 'string',
            defaultValue: '—',
            description: 'The answer behind the failure, already worded.',
        },
        {
            name: 'detail',
            type: 'string',
            defaultValue: '—',
            description: 'The answer itself, shown when the reader opens the toast.',
        },
        {
            name: 'data',
            type: 'Dictionary',
            defaultValue: '—',
            description: 'Whatever the failure carried for the client to act on.',
        },
        {
            name: 'actions',
            type: 'ReactNode',
            defaultValue: '—',
            description: 'Buttons the toast carries, drawn under the message.',
        },
        {
            name: 'dismissAfterMs',
            type: 'Nullable<number>',
            defaultValue: 'the variant',
            description: "Absent takes the variant's policy; null waits for the reader.",
        },
        {
            name: 'isExpanded',
            type: 'boolean',
            defaultValue: 'false',
            description: 'Set by the queue; a caller has no reason to pass it.',
        },
    ],
    queueProps: [
        {
            name: 'notifications',
            type: 'Notification[]',
            defaultValue: '[]',
            description: 'What is on screen, oldest first, one entry per raise.',
        },
        {
            name: 'notify',
            type: '(draft: NotificationDraft) => void',
            defaultValue: '—',
            description: 'Raises a message of its own, stacked under the ones already there.',
        },
        {
            name: 'dismiss',
            type: '(id: string) => void',
            defaultValue: '—',
            description: 'Clears that toast, and the timer running against it.',
        },
        {
            name: 'toggle',
            type: '(id: string, isExpanded: boolean) => void',
            defaultValue: '—',
            description: 'Opens or closes a toast, showing its pills and its detail.',
        },
        {
            name: 'pause',
            type: '(id: string) => void',
            defaultValue: '—',
            description: 'Holds the countdown where it stands.',
        },
        {
            name: 'resume',
            type: '(id: string) => void',
            defaultValue: '—',
            description: 'Restarts the countdown from what is left.',
        },
    ],
}
