import { Const } from '@common-ux/Const'
import type { ReactNode } from 'react'
import type { AccessibleProps } from '../index.types'
import './Form.styles.css'

type RadioGroupProps = AccessibleProps & {
    label: string
    htmlFor: string
    children: ReactNode
    error?: string
}

/**
 * A named set of radios, with the error that belongs to the set.
 *
 * @param props - what the element is given.
 * @example
 * <RadioGroup label="Plan" htmlFor="plan">
 *     <RadioButton name="plan" control={control} value="monthly" onChange={pick} />
 * </RadioGroup>
 */
export const RadioGroup = ({
    label,
    htmlFor,
    children,
    error,
    ariaLabel,
    className,
    style,
}: RadioGroupProps) => (
    <div
        className={`radio-group ${className || ''}`.trim()}
        aria-label={ariaLabel || label}
        role="radiogroup"
        style={style}
    >
        <label htmlFor={htmlFor} style={{ zIndex: Const.ZIndex.base }}>
            {label}
        </label>
        {children}
        {error && (
            <p className="error-msg" role="alert">
                *{error}
            </p>
        )}
    </div>
)
