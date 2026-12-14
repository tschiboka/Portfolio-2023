import type { ReactNode } from 'react'
import type { AccessibleProps } from '../index.types'
import './Form.styles.css'

type ButtonGroupProps = AccessibleProps & {
    children: ReactNode
}

/**
 * A row of form buttons, spaced as one control.
 *
 * @param props - what the element is given.
 * @example
 * <ButtonGroup>
 *     <Button>Save</Button>
 *     <Button variant="secondary">Cancel</Button>
 * </ButtonGroup>
 */
export const ButtonGroup = ({ children, ariaLabel, className, style }: ButtonGroupProps) => (
    <div className={`button-group ${className || ''}`.trim()} aria-label={ariaLabel} style={style}>
        {children}
    </div>
)
