import { IoAlertCircle, IoCheckmarkCircle, IoInformationCircle, IoWarning } from 'react-icons/io5'
import type { IconType } from 'react-icons'
import type { ToastVariant } from './Toast.types'
import type { PillColor } from '../Pill'

/**
 * The face each variant wears, and the words its own controls use.
 *
 * Typed rather than `as const`: a union of four component types is the shape the checker cannot
 * resolve, and one `IconType` is what both the icon and its caller expect.
 */
export const ToastConstants: {
    variants: Record<ToastVariant, { Icon: IconType; pill: PillColor }>
    /** The colour every kind pill wears: a category, not a verdict. */
    kindPill: PillColor
    iconSize: number
    labels: {
        dismiss: string
        expand: string
        collapse: string
        countdown: (seconds: number) => string
    }
} = {
    variants: {
        error: { Icon: IoAlertCircle, pill: 'error' },
        warning: { Icon: IoWarning, pill: 'warning' },
        info: { Icon: IoInformationCircle, pill: 'accent' },
        success: { Icon: IoCheckmarkCircle, pill: 'success' },
    },
    kindPill: 'gray',
    iconSize: 22,
    labels: {
        dismiss: 'Dismiss',
        expand: 'Show more',
        collapse: 'Show less',
        countdown: (seconds: number) => `${seconds}s left`,
    },
}
