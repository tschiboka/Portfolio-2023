import type { ToastStackProps } from './Toast.types'
import './ToastStack.styles.css'

/**
 * Where the raised messages sit: one column above every other layer.
 *
 * @param props - the toasts to draw.
 * @example
 * <ToastStack>
 *     <Toast message="Failed to load settings" />
 * </ToastStack>
 */
export const ToastStack = ({ children }: ToastStackProps) => (
    <div className="ToastStack">{children}</div>
)
