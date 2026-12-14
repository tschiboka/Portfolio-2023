import { useEffect, useState } from 'react'
import { DateTime } from '@common-utils'
import { isDefined } from '@common-utils/Predicate'
import { ToastConstants } from './Toast.constants'
import { Pill } from '../Pill'
import type { ToastProps } from './Toast.types'
import './Toast.styles.css'

/**
 * One transient message, shown over the page rather than inside it.
 *
 * @param props - what the message says, how it reads, and what the reader may do with it.
 * @example
 * <Toast title="Something went wrong" message="Failed to load home" kind="SERVER" status="500 Internal Server Error" />
 */
export const Toast = ({
    title,
    message,
    variant = 'error',
    kind,
    status,
    detail,
    dismissAfterMs,
    isExpanded = true,
    onToggle,
    onPause,
    onResume,
    actions,
    onDismiss,
}: ToastProps) => {
    const [isHovered, setIsHovered] = useState(false)
    const [remainingMs, setRemainingMs] = useState(isDefined(dismissAfterMs) ? dismissAfterMs : 0)
    const { Icon, pill } = ToastConstants.variants[variant]
    const isPaused = isHovered
    const isTimed = isDefined(dismissAfterMs)
    const secondMs = DateTime.Units.Ms.fromSec(1)

    useEffect(() => {
        if (!isTimed || isPaused) return

        const interval = setInterval(
            () => setRemainingMs((current) => Math.max(0, current - secondMs)),
            secondMs,
        )

        return () => clearInterval(interval)
    }, [isTimed, isPaused, secondMs])

    const hold = () => {
        setIsHovered(true)
        onPause?.()
    }

    const release = () => {
        setIsHovered(false)
        onResume?.()
    }

    const toggleLabel = isExpanded ? ToastConstants.labels.collapse : ToastConstants.labels.expand

    // What the reader may open: with no toggle to open it, it is always shown.
    const isBodyOpen = !onToggle || isExpanded

    return (
        <div
            className={`Toast Toast--${variant}`}
            role="alert"
            onMouseEnter={hold}
            onMouseLeave={release}
            onFocus={hold}
            onBlur={release}
        >
            <div className="Toast__header">
                <span className="Toast__icon" aria-hidden="true">
                    <Icon size={ToastConstants.iconSize} />
                </span>
                <span className="Toast__title">{title}</span>
                {onDismiss && (
                    <button
                        type="button"
                        className="Toast__dismiss"
                        aria-label={ToastConstants.labels.dismiss}
                        onClick={onDismiss}
                    >
                        ×
                    </button>
                )}
            </div>
            <span className="Toast__message">{message}</span>
            {(kind || status || detail || actions) && (
                <div className="Toast__body">
                    {detail && onToggle && (
                        <button
                            type="button"
                            className="Toast__toggle"
                            aria-expanded={isExpanded}
                            onClick={onToggle}
                        >
                            {toggleLabel}
                        </button>
                    )}
                    {isBodyOpen && detail && <pre className="Toast__detail">{detail}</pre>}
                    {isBodyOpen && (kind || status) && (
                        <div className="Toast__meta">
                            <div className="Toast__pills">
                                {kind && (
                                    <Pill
                                        label={kind}
                                        color={ToastConstants.kindPill}
                                        variant="outlined"
                                    />
                                )}
                                {status && <Pill label={status} color={pill} variant="outlined" />}
                            </div>
                        </div>
                    )}
                    {actions && <div className="Toast__actions">{actions}</div>}
                </div>
            )}
            {isTimed && (
                <span className="Toast__countdown" aria-hidden="true">
                    {ToastConstants.labels.countdown(Math.ceil(remainingMs / secondMs))}
                </span>
            )}
            {isTimed && (
                <span className="Toast__bar" aria-hidden="true">
                    <span
                        className={`Toast__bar-fill${isPaused ? ' Toast__bar-fill--paused' : ''}`}
                        style={{ animationDuration: `${dismissAfterMs}ms` }}
                    />
                </span>
            )}
        </div>
    )
}
