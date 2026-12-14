import type { ReactNode } from 'react'
import type { ToastVariant } from '@common-ux/Toast'
import type { Dictionary, Nullable } from '@common-utils/Generics'

/** One message waiting on screen: every raise is its own toast, never a replacement. */
export type Notification = {
    /** What the queue names it by, so each raise stands on its own. */
    id: string
    variant: ToastVariant
    /** The line the reader sees first, above the message. */
    title: string
    message: string
    /** What kind of failure this is, carried in a pill. */
    kind?: string
    /** The answer behind the failure, already worded - `500 Internal Server Error`. */
    status?: string
    /** The answer itself, shown when the reader opens the toast. */
    detail?: string
    /** Whatever the client needs in order to act on the failure. */
    data?: Dictionary
    /** Buttons the toast carries, drawn under the message. */
    actions?: ReactNode
    /** Overrides how long this one stays; `null` waits for the reader, absent takes the variant's. */
    dismissAfterMs?: Nullable<number>
    /** Whether the reader has opened it, which shows the pills and the detail. */
    isExpanded?: boolean
}

/** How one kind of failure reads, before the answer adds the words only that answer knows. */
export type NotificationFace = {
    variant: ToastVariant
    title: string
    message: string
    /** The pill that names this kind of failure. */
    kind: string
}

/** What a caller raises: everything a notification holds, less the name the queue gives it. */
export type NotificationDraft = Omit<Notification, 'id'>

/** A countdown running against one toast: how much it has left, and when that count began. */
export type NotificationTimer = {
    /** Absent while the countdown is held. */
    timeout?: ReturnType<typeof setTimeout>
    remainingMs: number
    startedAt: number
}

/** What a caller may do with the queue: raise a message, or hold and clear the one it raised. */
export type NotificationContextValues = {
    notifications: Notification[]
    notify: (draft: NotificationDraft) => void
    dismiss: (id: string) => void
    toggle: (id: string, isExpanded: boolean) => void
    pause: (id: string) => void
    resume: (id: string) => void
}

/** What `NotificationProvider` wraps, which is the app below it. */
export type NotificationProviderProps = {
    children: ReactNode
}
