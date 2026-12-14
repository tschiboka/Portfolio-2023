import { Control, Controller, Path } from 'react-hook-form'
import { BsEye, BsEyeSlash } from 'react-icons/bs'
import { FieldValues } from './Form.types'
import type { AccessibleProps } from '../index.types'
import './Form.styles.css'

type InputProps<TFieldValues extends FieldValues = FieldValues> = AccessibleProps & {
    name: Path<TFieldValues>
    control: Control<TFieldValues>
    type: 'text' | 'email' | 'number' | 'search' | 'tel' | 'password' | 'date'
    autoComplete?: string
    placeholder?: string
    addRevealPasswordIcon?: boolean
    revealPassword?: boolean
    setRevealPassword?: (reveal: boolean) => void
}

/**
 * A text input bound to the form's control, revealing a password where asked.
 *
 * @template T - the form's field values, which the field names its own from.
 * @param props - what the element is given.
 * @example
 * <Input name="email" control={control} type="email" />
 */
export const Input = <T extends FieldValues>({
    name,
    control,
    type,
    autoComplete,
    addRevealPasswordIcon,
    revealPassword,
    setRevealPassword,
    ariaLabel,
    className,
    style,
    ...rest
}: InputProps<T>) => (
    <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
            <div className={className ?? 'wrapped-component'} style={style}>
                <div className="wrapped-input">
                    <input
                        id={name}
                        aria-label={ariaLabel}
                        autoComplete={autoComplete}
                        type={type === 'password' && revealPassword ? 'text' : type}
                        className={type === 'date' && field.value ? 'has-value' : undefined}
                        {...rest}
                        {...field}
                    />
                    {addRevealPasswordIcon && (
                        <div
                            className="action-icon"
                            role="button"
                            aria-label="Toggle password visibility"
                            onClick={() => setRevealPassword?.(!revealPassword)}
                        >
                            {revealPassword ? <BsEyeSlash /> : <BsEye />}
                        </div>
                    )}
                </div>
                {fieldState.error && (
                    <p className="error-msg" role="alert">
                        *{fieldState.error.message}
                    </p>
                )}
            </div>
        )}
    />
)
