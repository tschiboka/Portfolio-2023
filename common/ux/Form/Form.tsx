import type { FormHTMLAttributes, ReactNode } from 'react'
import type { AccessibleProps } from '../index.types'
import './Form.styles.css'

type FormProps = AccessibleProps &
    Omit<FormHTMLAttributes<HTMLFormElement>, 'className' | 'style'> & {
        children: ReactNode
    }

/**
 * The form element a screen's fields sit in.
 *
 * @param props - what the element is given.
 * @example
 * <Form ariaLabel="Login">
 *     <Form.Input name="email" control={control} type="email" />
 * </Form>
 */
export const Form = ({ children, ariaLabel, className, style, ...rest }: FormProps) => (
    <form aria-label={ariaLabel} className={className} style={style} {...rest}>
        {children}
    </form>
)
