import type { ToastVariant } from '@common-ux'
import type { NotificationDraft } from '@shared-context'

/** One row of a props table: what a prop takes, what it falls back to, and what it does. */
export type ToastPropRow = {
    name: string
    type: string
    defaultValue: string
    description: string
}

/** One combination of the two pills a toast carries. */
export type ToastPillCase = {
    key: string
    title: string
    message: string
    kind?: string
    status?: string
}

/** The words each variant wears when it is shown for its own sake. */
export type ToastVariantCase = {
    variant: ToastVariant
    title: string
    message: string
}

/** One message the story raises into the app's queue, with the word its button wears. */
export type ToastRaiseCase = {
    label: string
    notification: NotificationDraft
}

/** One case the sandbox can answer, and what the client should do with it. */
export type ToastSandboxCase = {
    label: string
    route: string
    note: string
}
