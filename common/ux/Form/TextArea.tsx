import { Control, Controller, Path } from 'react-hook-form'
import { Const } from '@common-ux/Const'
import { FieldValues } from './Form.types'
import { TextAreaConstants } from './TextArea.constants'
import type { AccessibleProps } from '../index.types'
import './Form.styles.css'

type TextAreaProps<TFieldValues extends FieldValues = FieldValues> = AccessibleProps & {
    name: Path<TFieldValues>
    control: Control<TFieldValues>
    placeholder?: string
    maxLength?: number
    rows?: number
}

/**
 * A multi-line input bound to the form's control, with its own label and error.
 *
 * @template T - the form's field values, which the field names its own from.
 * @param props - what the element is given.
 * @example
 * <TextArea name="notes" control={control} maxLength={500} />
 */
export const TextArea = <T extends FieldValues>({
    name,
    control,
    maxLength,
    rows = TextAreaConstants.rows,
    ariaLabel,
    className,
    style,
    ...rest
}: TextAreaProps<T>) => (
    <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
            <div className={className ?? 'wrapped-component wrapped-textarea'} style={style}>
                <div className="wrapped-input">
                    <textarea
                        id={name}
                        aria-label={ariaLabel}
                        data-gramm="false"
                        data-gramm_editor="false"
                        data-enable-grammarly="false"
                        maxLength={maxLength}
                        rows={rows}
                        {...rest}
                        {...field}
                    />
                </div>
                {fieldState.error ? (
                    <p className="error-msg" role="alert">
                        *{fieldState.error.message}
                    </p>
                ) : (
                    maxLength && (
                        <span className="textarea__info" style={{ zIndex: Const.ZIndex.base }}>
                            <span className="highlight">{field.value.length} </span>
                            of {maxLength} chars
                        </span>
                    )
                )}
            </div>
        )}
    />
)
