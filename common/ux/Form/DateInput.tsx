import { useEffect, useRef, useState } from 'react'
import { Control, Controller, Path } from 'react-hook-form'
import { BsCalendar3, BsChevronLeft, BsChevronRight, BsX } from 'react-icons/bs'
import { Const } from '@common-ux/Const'
import { Arrays, Regexp } from '@common-utils'
import { FieldValues } from './Form.types'
import { DateInputUtils } from './DateInput.utils'
import { DateInputConstants } from './DateInput.constants'
import type { KeyboardEvent } from 'react'
import type { Nullable } from '@common-utils'
import type { AccessibleProps } from '../index.types'
import './Form.styles.css'

type DateInputProps<TFieldValues extends FieldValues = FieldValues> = AccessibleProps & {
    name: Path<TFieldValues>
    control: Control<TFieldValues>
    placeholder?: string
    min?: string
    max?: string
}

/**
 * A date field: typing `dd/mm/yyyy`, or picking the day from the calendar it opens.
 *
 * @template T - the form's field values, which the field names its own from.
 * @param props - what the element is given.
 * @example
 * <DateInput name="birthday" control={control} />
 */
export const DateInput = <T extends FieldValues>({
    name,
    control,
    placeholder = 'dd/mm/yyyy',
    min,
    max,
    ariaLabel,
    className,
    style,
}: DateInputProps<T>) => {
    const [open, setOpen] = useState(false)
    const [flipUp, setFlipUp] = useState(false)
    const [textValue, setTextValue] = useState('')
    const [viewYear, setViewYear] = useState(new Date().getFullYear())
    const [viewMonth, setViewMonth] = useState(new Date().getMonth())
    const [focusedDay, setFocusedDay] = useState<Nullable<number>>(null)
    const [yearPickerOpen, setYearPickerOpen] = useState(false)

    const containerRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)
    const calendarRef = useRef<HTMLDivElement>(null)
    const yearListRef = useRef<HTMLDivElement>(null)

    // Close on click outside
    useEffect(() => {
        const handleOutsideClick = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setOpen(false)
                setYearPickerOpen(false)
            }
        }
        document.addEventListener('mousedown', handleOutsideClick)
        return () => document.removeEventListener('mousedown', handleOutsideClick)
    }, [])

    // Scroll selected year into view
    useEffect(() => {
        if (yearPickerOpen && yearListRef.current) {
            const selected = yearListRef.current.querySelector('.selected')
            if (selected) selected.scrollIntoView({ block: 'center' })
        }
    }, [yearPickerOpen])

    const handleOpen = () => {
        if (!open) {
            const rect = containerRef.current?.getBoundingClientRect()
            if (rect) {
                const spaceBelow = window.innerHeight - rect.bottom
                setFlipUp(spaceBelow < DateInputConstants.calendarHeight)
            }
        }
        setOpen(!open)
        setYearPickerOpen(false)
    }

    const handleTextChange = (value: string, onChange: (val: string) => void) => {
        const digits = value.replace(Regexp.NonDigit, '').slice(0, DateInputConstants.digitCount)
        const isDeleting = digits.length < textValue.replace(Regexp.NonDigit, '').length
        const formatted = DateInputUtils.formatDigits(digits, isDeleting)

        setTextValue(formatted)

        const iso = DateInputUtils.parseDate(formatted)
        if (iso) {
            onChange(iso)
            const [y, m] = iso.split('-').map(Number)
            setViewYear(y)
            setViewMonth(m - 1)
        } else if (formatted === '') onChange('')
    }

    const handleDayClick = (day: number, onChange: (val: string) => void) => {
        const iso = DateInputUtils.toISODate(viewYear, viewMonth, day)

        // Check min/max
        if (min && iso < min) return
        if (max && iso > max) return

        onChange(iso)
        setTextValue(DateInputUtils.formatDate(iso))
        setOpen(false)
        setYearPickerOpen(false)
    }

    const handlePrevMonth = () => {
        if (viewMonth === 0) {
            setViewMonth(DateInputConstants.monthCount - 1)
            setViewYear(viewYear - 1)
        } else setViewMonth(viewMonth - 1)
    }

    const handleNextMonth = () => {
        if (viewMonth === DateInputConstants.monthCount - 1) {
            setViewMonth(0)
            setViewYear(viewYear + 1)
        } else setViewMonth(viewMonth + 1)
    }

    const handleToday = (onChange: (val: string) => void) => {
        const today = new Date()
        const iso = DateInputUtils.toISODate(today.getFullYear(), today.getMonth(), today.getDate())
        onChange(iso)
        setTextValue(DateInputUtils.formatDate(iso))
        setViewYear(today.getFullYear())
        setViewMonth(today.getMonth())
        setOpen(false)
        setYearPickerOpen(false)
    }

    const handleClear = (onChange: (val: string) => void) => {
        onChange('')
        setTextValue('')
    }

    const handleKeyDown = (
        e: KeyboardEvent,
        daysInMonth: number,
        onChange: (val: string) => void,
    ) => {
        if (!open) return

        const current = focusedDay ?? 1

        switch (e.key) {
            case 'ArrowLeft':
                e.preventDefault()
                setFocusedDay(current > 1 ? current - 1 : daysInMonth)
                break
            case 'ArrowRight':
                e.preventDefault()
                setFocusedDay(current < daysInMonth ? current + 1 : 1)
                break
            case 'ArrowUp':
                e.preventDefault()
                setFocusedDay(
                    current > DateInputConstants.daysPerWeek
                        ? current - DateInputConstants.daysPerWeek
                        : current + daysInMonth - DateInputConstants.daysPerWeek,
                )
                break
            case 'ArrowDown':
                e.preventDefault()
                setFocusedDay(
                    current + DateInputConstants.daysPerWeek <= daysInMonth
                        ? current + DateInputConstants.daysPerWeek
                        : current - daysInMonth + DateInputConstants.daysPerWeek,
                )
                break
            case 'Enter':
                e.preventDefault()
                handleDayClick(current, onChange)
                break
            case 'Escape':
                e.preventDefault()
                setOpen(false)
                setYearPickerOpen(false)
                break
        }
    }

    const handleInputKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
            setOpen(false)
            setYearPickerOpen(false)
        }
    }

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => {
                // Derive display from field value when textValue hasn't been manually set
                const displayValue = field.value ? DateInputUtils.formatDate(field.value) : ''
                const inputValue = textValue || displayValue
                const daysInMonth = DateInputUtils.getDaysInMonth(viewYear, viewMonth)
                const firstDay = DateInputUtils.getFirstDayOfMonth(viewYear, viewMonth)
                const today = new Date()
                const todayISO = DateInputUtils.toISODate(
                    today.getFullYear(),
                    today.getMonth(),
                    today.getDate(),
                )
                const selectedISO = field.value as string
                return (
                    <div
                        ref={containerRef}
                        aria-label={ariaLabel}
                        className={`date-input${open ? ' picker-open' : ''} ${className ?? 'wrapped-component'}`}
                        style={style}
                    >
                        <div className="wrapped-input">
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder={placeholder}
                                value={inputValue}
                                onChange={(e) => handleTextChange(e.target.value, field.onChange)}
                                onKeyDown={handleInputKeyDown}
                            />
                            <div
                                className="action-icon date-input__icon"
                                role="button"
                                aria-label="Toggle calendar"
                                onClick={handleOpen}
                            >
                                <BsCalendar3 />
                            </div>
                        </div>
                        {open && (
                            <div
                                ref={calendarRef}
                                className={`date-input__calendar${flipUp ? ' flip-up' : ''}`}
                                style={{ zIndex: Const.ZIndex.dropdown }}
                                onKeyDown={(e) => handleKeyDown(e, daysInMonth, field.onChange)}
                            >
                                <div className="date-input__header">
                                    <button type="button" onClick={handlePrevMonth}>
                                        <BsChevronLeft />
                                    </button>
                                    <button
                                        type="button"
                                        className="date-input__month-year-btn"
                                        onClick={() => setYearPickerOpen(!yearPickerOpen)}
                                    >
                                        {DateInputConstants.months[viewMonth]} {viewYear}
                                    </button>
                                    <button type="button" onClick={handleNextMonth}>
                                        <BsChevronRight />
                                    </button>
                                </div>
                                {yearPickerOpen ? (
                                    <div className="date-input__year-picker">
                                        <div className="date-input__year-list" ref={yearListRef}>
                                            {Arrays.generate(
                                                DateInputConstants.maxYear -
                                                    DateInputConstants.minYear +
                                                    1,
                                                (i) => DateInputConstants.minYear + i,
                                            ).map((y) => (
                                                <button
                                                    key={y}
                                                    type="button"
                                                    className={`date-input__year-option${y === viewYear ? ' selected' : ''}`}
                                                    onClick={() => setViewYear(y)}
                                                >
                                                    {y}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="date-input__month-list">
                                            {DateInputConstants.months.map((m, i) => (
                                                <button
                                                    key={m}
                                                    type="button"
                                                    className={`date-input__month-option${i === viewMonth ? ' selected' : ''}`}
                                                    onClick={() => {
                                                        setViewMonth(i)
                                                        setYearPickerOpen(false)
                                                    }}
                                                >
                                                    {m}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="date-input__days-header">
                                            {DateInputConstants.weekdays.map((d) => (
                                                <span key={d}>{d}</span>
                                            ))}
                                        </div>
                                        <div className="date-input__grid" role="grid" tabIndex={0}>
                                            {Arrays.generate(firstDay, (i) => (
                                                <span
                                                    key={`empty-${i}`}
                                                    className="date-input__empty"
                                                />
                                            ))}
                                            {Arrays.generate(daysInMonth, (i) => {
                                                const day = i + 1
                                                const iso = DateInputUtils.toISODate(
                                                    viewYear,
                                                    viewMonth,
                                                    day,
                                                )
                                                const isSelected = iso === selectedISO
                                                const isToday = iso === todayISO
                                                const dayOfWeek =
                                                    (firstDay + i) % DateInputConstants.daysPerWeek
                                                const isWeekend =
                                                    dayOfWeek >= DateInputConstants.weekendStart
                                                const isDisabled =
                                                    (min && iso < min) || (max && iso > max)
                                                const isFocused = day === focusedDay
                                                const classes = [
                                                    'date-input__day',
                                                    isSelected && 'selected',
                                                    isToday && 'today',
                                                    isWeekend ? 'weekend' : 'weekday',
                                                    isDisabled && 'disabled',
                                                    isFocused && 'focused',
                                                ]
                                                    .filter(Boolean)
                                                    .join(' ')
                                                return (
                                                    <button
                                                        key={day}
                                                        type="button"
                                                        className={classes}
                                                        onClick={() =>
                                                            !isDisabled &&
                                                            handleDayClick(day, field.onChange)
                                                        }
                                                        onMouseEnter={() => setFocusedDay(day)}
                                                    >
                                                        {day}
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </>
                                )}
                                <div className="date-input__footer">
                                    <button
                                        type="button"
                                        className="date-input__footer-btn"
                                        onClick={() => handleToday(field.onChange)}
                                    >
                                        Today
                                    </button>
                                    <button
                                        type="button"
                                        className="date-input__footer-btn date-input__footer-btn--clear"
                                        onClick={() => handleClear(field.onChange)}
                                        disabled={!textValue}
                                    >
                                        <BsX /> Clear
                                    </button>
                                </div>
                            </div>
                        )}
                        {fieldState.error && (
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
