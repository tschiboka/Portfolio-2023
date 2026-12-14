import { Control, Controller, Path } from 'react-hook-form'
import { BsChevronBarDown, BsChevronBarUp, BsSearch } from 'react-icons/bs'
import { ChangeEvent, ReactNode, useEffect, useRef, useState } from 'react'
import { Const } from '@common-ux/Const'
import { hasLength, Regexp } from '@common-utils'
import { FieldValues } from './Form.types'
import type { SearchInputOption, SearchInputOptionButtonIcons } from './SearchInput.types'
import type { AccessibleProps } from '../index.types'
import './Form.styles.css'

type SearchInputProps<TValue extends string, TFieldValues extends FieldValues> = AccessibleProps & {
    name: Path<TFieldValues>
    options: SearchInputOption<TValue>[]
    buttonIcon?: SearchInputOptionButtonIcons
    icon?: ReactNode
    showIconWithInput?: boolean
    control: Control<TFieldValues>
    placeholder?: string
    highlightMatch?: boolean
    onSelect: (option: SearchInputOption<TValue>) => void
}

/**
 * A field that searches a list as it is typed, picking from the options it offers.
 *
 * @template TValue - the option values the list is searched by.
 * @template TFieldValues - the form's field values, which the field names its own from.
 * @param props - what the element is given.
 * @example
 * <SearchInput name="user" options={users} control={control} onSelect={pick} />
 */
export const SearchInput = <
    TValue extends string = string,
    TFieldValues extends FieldValues = FieldValues,
>({
    name,
    options,
    buttonIcon = 'magnifyingglass',
    showIconWithInput = true,
    control,
    onSelect,
    placeholder,
    highlightMatch = false,
    ariaLabel,
    className,
    style,
    ...rest
}: SearchInputProps<TValue, TFieldValues>) => {
    const [open, setOpen] = useState(false)
    const openClassStr = open ? 'open' : 'closed'
    const containerRef = useRef<HTMLDivElement>(null)

    const mapButtonIcon = (iconName: SearchInputOptionButtonIcons) => {
        switch (iconName) {
            case 'arrow':
                return open ? (
                    <BsChevronBarUp onClick={() => setOpen(!open)} />
                ) : (
                    <BsChevronBarDown onClick={() => setOpen(!open)} />
                )
            case 'magnifyingglass':
                return <BsSearch onClick={() => setOpen(!open)} />
        }
    }

    const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node))
            setOpen(false)
    }

    const getFilteredOptions = (text = '') =>
        options.filter((option) =>
            (option.label || '')
                .toUpperCase()
                .replace(Regexp.Whitespace, '')
                .includes(text.replace(Regexp.Whitespace, '').toUpperCase()),
        )

    const getOptions = (options: SearchInputOption<TValue>[], input: string) =>
        options.map((option) => (
            <div
                className="option"
                key={option.label}
                onClick={() => {
                    setOpen(false)
                    onSelect(option)
                }}
            >
                {option.icon && (
                    <span className="icon" style={{ color: option.iconColor }}>
                        {option.icon}
                    </span>
                )}
                {highlightMatch
                    ? getHighlightedSearchOptionText(
                          option.label.toLowerCase(),
                          (input || '').toLocaleLowerCase(),
                      )
                    : option.label}
            </div>
        ))

    const getHighlightedSearchOptionText = (text: string, input: string): ReactNode => {
        const prefix = text.split(input)[0]
        const suffixIndex = prefix.length + input.length
        const suffix = text.substring(suffixIndex)
        return (
            <span>
                {prefix}
                <span className="highlight">{input}</span>
                {suffix}
            </span>
        )
    }

    const getLabel = (options: SearchInputOption[], value: string) =>
        options.find((o) => o.label === value)?.label

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => {
                const {
                    onBlur: fieldOnBlur,
                    onChange: fieldOnChange,
                    value,
                    ...restFieldProps
                } = field
                const handleOnBlur = () => fieldOnBlur?.()
                const handleOnChange = (event: ChangeEvent<HTMLInputElement>) => {
                    fieldOnChange?.(event)
                    setOpen(true)
                }
                return (
                    <div
                        ref={containerRef}
                        aria-label={ariaLabel}
                        className={className ?? 'wrapped-component ' + openClassStr}
                        style={style}
                    >
                        <div
                            className={
                                'wrapped-input ' + (showIconWithInput ? 'show-input-icon' : '')
                            }
                        >
                            {showIconWithInput && (open || (!open && field.value)) && (
                                <div className="show-icon">
                                    {options.find((o: SearchInputOption) => o.label === value)
                                        ?.icon || Const.ColorSign[field.value]}
                                </div>
                            )}
                            <input
                                id={name}
                                type="text"
                                className={
                                    (showIconWithInput && field.value) || open ? 'icon-padding' : ''
                                }
                                value={getLabel(options, field.value) || field.value}
                                placeholder={placeholder}
                                onBlur={handleOnBlur}
                                onChange={handleOnChange}
                                {...rest}
                                {...restFieldProps}
                            />
                            <div className="action-icon" role="button" aria-label="Search action">
                                {mapButtonIcon(buttonIcon)}
                            </div>
                        </div>
                        {open && (
                            <div
                                className="option-dropdown"
                                style={{ zIndex: Const.ZIndex.dropdown }}
                            >
                                {getFilteredOptions(value) &&
                                hasLength(getFilteredOptions(value)) ? (
                                    getOptions(getFilteredOptions(value), value)
                                ) : (
                                    <div className="option">No match in selection</div>
                                )}
                            </div>
                        )}
                        {!open && fieldState.error && (
                            <p className="error-msg" role="alert">
                                *{fieldState.error.message}
                            </p>
                        )}
                    </div>
                )
            }}
        />
    )
}
