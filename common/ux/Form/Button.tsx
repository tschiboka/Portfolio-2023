import type { ReactNode } from 'react'
import type { VoidFunction } from '@common-utils'
import type { AccessibleProps } from '../index.types'
import '../Button'
import './Form.styles.css'

type ButtonProps = AccessibleProps & {
    children: ReactNode
    type?: 'submit' | 'button' | 'reset'
    variant?: 'primary' | 'secondary'
    disabled?: boolean
    onClick?: VoidFunction
}

/**
 * The submit or cancel button a form carries, as the form styles it.
 *
 * @param props - what the element is given.
 * @example
 * <Button type="submit">Save</Button>
 */
export const Button = ({
    children,
    type = 'button',
    variant = 'primary',
    disabled,
    onClick,
    ariaLabel,
    className,
    style,
}: ButtonProps) => (
    <button
        type={type}
        aria-label={ariaLabel}
        className={
            `btn${variant === 'secondary' ? ' secondary' : ''}${className ? ` ${className}` : ''}`.trim() ||
            undefined
        }
        style={style}
        disabled={disabled}
        onClick={onClick}
    >
        {children}
    </button>
)
