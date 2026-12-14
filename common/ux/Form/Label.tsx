import { Const } from '@common-ux/Const'
import type { ReactNode } from 'react'
import type { AccessibleProps } from '../index.types'
import './Form.styles.css'

type LabelProps = AccessibleProps & {
    for: string
    children?: ReactNode
}

/**
 * The label a field is named by.
 *
 * @param props - what the element is given.
 * @example
 * <Label for="email">Email</Label>
 */
export const Label = ({ for: htmlFor, children, ariaLabel, className, style }: LabelProps) => (
    <label
        htmlFor={htmlFor}
        aria-label={ariaLabel}
        className={`form-label ${className || ''}`}
        style={{ zIndex: Const.ZIndex.base, ...style }}
    >
        {children}
    </label>
)
