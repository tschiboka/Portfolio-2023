import type { AccessibleProps } from '../index.types'
import '../Button'
import './Form.styles.css'

type SubmitErrorMessageProps = AccessibleProps & {
    text?: string
    variant?: 'success' | 'error' | 'info' | 'warning'
}

/**
 * The message a form shows after a submit, drawn only when there is one.
 *
 * @param props - what the element is given.
 * @example
 * <SubmitErrorMessage text="Wrong password" />
 */
export const SubmitErrorMessage = ({
    text,
    variant = 'error',
    ariaLabel,
    className,
    style,
}: SubmitErrorMessageProps) => {
    if (!text) return null

    return (
        <div
            role="alert"
            aria-label={ariaLabel}
            className={
                `submit-error-message ${variant}${className ? ` ${className}` : ''}`.trim() ||
                undefined
            }
            style={style}
        >
            {text}
        </div>
    )
}
