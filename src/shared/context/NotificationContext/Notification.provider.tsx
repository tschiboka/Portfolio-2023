import { useCallback, useEffect, useRef, useState } from 'react'
import { Toast } from '@common-ux'
import { Query } from '@common-utils/Query'
import { isDefined, isNullish, isUndefined } from '@common-utils/Predicate'
import { NotificationConstants } from './Notification.constants'
import { NotificationContext } from './Notification.context'
import { NotificationUtils } from './Notification.utils'
import type { Dictionary, Optional } from '@common-utils/Generics'
import type {
    Notification,
    NotificationContextValues,
    NotificationDraft,
    NotificationProviderProps,
    NotificationTimer,
} from './NotificationContext.types'

/**
 * Holds the messages raised over the app, each its own toast, and clears it once it has been read.
 *
 * @param props - the tree the provider wraps.
 * @returns the context provider, drawing the toasts its consumers raised.
 */
export const NotificationProvider = ({ children }: NotificationProviderProps) => {
    const [notifications, setNotifications] = useState<Notification[]>([])
    const timers = useRef<Dictionary<NotificationTimer>>({})
    const sequence = useRef(0)

    /** How long this one is given: its own answer if it has one, the variant's otherwise. */
    const resolveDismissAfterMs = (draft: NotificationDraft): Optional<number> => {
        const policy = isUndefined(draft.dismissAfterMs)
            ? NotificationConstants.dismissAfterMs[draft.variant]
            : draft.dismissAfterMs

        return isNullish(policy) ? undefined : policy
    }

    const dismiss = useCallback((id: string) => {
        clearTimeout(timers.current[id]?.timeout)
        delete timers.current[id]
        setNotifications((current) => current.filter((notification) => notification.id !== id))
    }, [])

    const schedule = useCallback(
        (id: string, dismissAfterMs?: number) => {
            clearTimeout(timers.current[id]?.timeout)
            delete timers.current[id]

            if (isUndefined(dismissAfterMs)) return

            timers.current[id] = {
                remainingMs: dismissAfterMs,
                startedAt: Date.now(),
                timeout: setTimeout(() => dismiss(id), dismissAfterMs),
            }
        },
        [dismiss],
    )

    const pause = useCallback((id: string) => {
        const timer = timers.current[id]
        if (!timer?.timeout) return

        clearTimeout(timer.timeout)
        timers.current[id] = {
            remainingMs: Math.max(0, timer.remainingMs - (Date.now() - timer.startedAt)),
            startedAt: Date.now(),
        }
    }, [])

    const notify = useCallback(
        (draft: NotificationDraft) => {
            sequence.current += 1
            const id = String(sequence.current)
            // A message with something to open arrives open, so the reader sees it without asking.
            const isExpanded = isDefined(draft.detail)

            setNotifications((current) => [...current, { ...draft, id, isExpanded }])
            schedule(id, resolveDismissAfterMs(draft))
        },
        [schedule],
    )

    const resume = useCallback(
        (id: string) => {
            const timer = timers.current[id]
            if (!timer || timer.timeout) return

            timers.current[id] = {
                remainingMs: timer.remainingMs,
                startedAt: Date.now(),
                timeout: setTimeout(() => dismiss(id), timer.remainingMs),
            }
        },
        [dismiss],
    )

    const toggle = useCallback(
        (id: string, isExpanded: boolean) =>
            setNotifications((current) =>
                current.map((notification) =>
                    notification.id === id ? { ...notification, isExpanded } : notification,
                ),
            ),
        [],
    )

    useEffect(
        () =>
            void Query.ApiClient.onFailure((event) =>
                notify(NotificationUtils.getFailureNotification(event)),
            ),
        [notify],
    )

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return

            const [oldest] = notifications
            if (oldest) dismiss(oldest.id)
        }

        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [notifications, dismiss])

    useEffect(
        () => () => Object.values(timers.current).forEach((timer) => clearTimeout(timer?.timeout)),
        [],
    )

    const contextValues: NotificationContextValues = {
        notifications,
        notify,
        dismiss,
        toggle,
        pause,
        resume,
    }

    return (
        <NotificationContext.Provider value={contextValues}>
            {children}
            <Toast.Stack>
                {notifications.map((notification) => {
                    const {
                        id,
                        variant,
                        title,
                        message,
                        kind,
                        status,
                        detail,
                        actions,
                        isExpanded,
                    } = notification
                    return (
                        <Toast.Item
                            key={id}
                            variant={variant}
                            title={title}
                            message={message}
                            kind={kind}
                            status={status}
                            detail={detail}
                            actions={actions}
                            isExpanded={isExpanded}
                            dismissAfterMs={resolveDismissAfterMs(notification)}
                            onToggle={() => toggle(id, !isExpanded)}
                            onPause={() => pause(id)}
                            onResume={() => resume(id)}
                            onDismiss={() => dismiss(id)}
                        />
                    )
                })}
            </Toast.Stack>
        </NotificationContext.Provider>
    )
}
