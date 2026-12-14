import type { ReactNode } from 'react'
import type { AccessibleProps } from '../index.types'
import './Form.styles.css'

type FieldsetProps = AccessibleProps & {
    children: ReactNode
    disabled?: boolean
}

/**
 * A group of fields, named and disabled as one.
 *
 * @param props - what the element is given.
 * @example
 * <Fieldset disabled>
 *     <Form.Input name="email" control={control} type="email" />
 * </Fieldset>
 */
export const Fieldset = ({ children, ariaLabel, className, style, disabled }: FieldsetProps) => (
    <fieldset className={className} aria-label={ariaLabel} style={style} disabled={disabled}>
        {children}
    </fieldset>
)
