import type { ReactNode } from 'react'
import type { VoidFunction } from '@common-utils/Generics'

/** How a toast reads. */
export type ToastVariant = 'error' | 'warning' | 'info' | 'success'

/** One transient message, shown over the page rather than inside it. */
export type ToastProps = {
    /** The line the reader sees first, above the message. */
    title: string
    message: string
    variant?: ToastVariant
    /** What kind of failure this is, carried in a pill. */
    kind?: string
    /** The answer behind the failure, already worded - `500 Internal Server Error`. */
    status?: string
    /** The answer itself, shown only while the toast is open. */
    detail?: string
    /** How long it stays, in milliseconds; omitted means it waits to be closed. */
    dismissAfterMs?: number
    /** Whether the reader has opened it, which shows the pills and the detail. */
    isExpanded?: boolean
    /** Opens or closes it; given wherever there is a `detail` to open. */
    onToggle?: VoidFunction
    /** Holds the countdown while the reader is on the toast. */
    onPause?: VoidFunction
    onResume?: VoidFunction
    /** Buttons the toast carries, drawn under the message. */
    actions?: ReactNode
    /** Clears the toast. */
    onDismiss?: VoidFunction
}

/** Where the raised messages sit, and the toasts drawn in it. */
export type ToastStackProps = {
    children: ReactNode
}
