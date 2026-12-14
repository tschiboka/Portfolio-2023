import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Const } from '@common-ux/Const'
import { isNonEmpty } from '@common-utils'
import { PopupUtils } from './Popup.utils'
import { ModalStyles } from './Modal.styles'
import { Stack } from '../Layout'
import type { ModalProps } from './Overlay.types'
import './Overlay.styles.css'

/**
 * The dialog an answer is given in, sized and toned by the caller.
 *
 * @param props - the title, the message, the buttons, and what a close runs.
 * @example
 * <Modal title="Delete visit" message="This cannot be undone." actions={actions} onClose={close} />
 */
export const Modal = ({
    ariaLabel,
    className,
    style,
    title,
    message,
    icon,
    size = 'md',
    mode = 'primary',
    actions = [],
    showClose = true,
    onClose,
    children,
}: ModalProps) => {
    const resolvedIcon = icon ?? PopupUtils.DefaultIcon[mode]
    const resolvedActions = showClose
        ? [...actions, { label: 'Close', variant: 'secondary' as const, onClick: onClose }]
        : actions

    PopupUtils.useScrollLock()

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        document.addEventListener('keydown', handleKeyDown)
        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [onClose])

    return createPortal(
        <div
            className="Overlay--popup__backdrop"
            style={{ zIndex: Const.ZIndex.backdrop }}
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label={ariaLabel ?? title}
                className={className ?? `Overlay--popup ${PopupUtils.ModeClass[mode]}`}
                style={{
                    zIndex: Const.ZIndex.panel,
                    ...ModalStyles.sizeStyle[size],
                    position: 'relative',
                    maxHeight: '85vh',
                    display: 'flex',
                    flexDirection: 'column',
                    ...style,
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {(resolvedIcon || title || showClose) && (
                    <Stack.Horizontal align="center" gap="12" className="Overlay--popup__header">
                        {resolvedIcon && <div className="Overlay--popup__icon">{resolvedIcon}</div>}
                        {title && <h3 className="Overlay--popup__title">{title}</h3>}
                        {showClose && (
                            <button
                                className="Overlay--popup__close"
                                onClick={onClose}
                                aria-label="Overlay Close"
                            >
                                &times;
                            </button>
                        )}
                    </Stack.Horizontal>
                )}
                {message && <div className="Overlay--popup__message">{message}</div>}
                <div style={{ overflowY: 'auto', flex: 1 }}>{children}</div>
                {isNonEmpty(resolvedActions) && (
                    <Stack.Vertical gap="8" wrap className="Overlay--popup__actions">
                        {resolvedActions.map(
                            (action) =>
                                (action.when ?? true) && (
                                    <button
                                        key={action.label}
                                        className={`Overlay--popup__action-btn${
                                            (action.variant ?? 'primary') === 'secondary'
                                                ? ' Overlay--popup__action-btn--secondary'
                                                : ''
                                        }`}
                                        onClick={action.onClick}
                                    >
                                        {action.label}
                                    </button>
                                ),
                        )}
                    </Stack.Vertical>
                )}
            </div>
        </div>,
        document.body,
    )
}
