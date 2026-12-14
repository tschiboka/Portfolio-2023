import { isNumber, isString, isTruthy } from '@common-utils'
import {
    TableCheckboxInput,
    TableDateInput,
    TableNumberInput,
    TableSearchInput,
    TableSelectInput,
    TableTextInput,
} from '../TableInputs'
import type { TableFilteringInput } from '../Table.types'

type FilterInputProps = {
    input: TableFilteringInput
    value: unknown
    onChange: (key: string, value: unknown) => void
}

/**
 * The one control a filter is edited with, chosen by the filter type.
 *
 * @param props - the filter it edits, the value it holds, and what a change runs.
 * @example
 * <FilterInput input={input} value={value} onChange={pick} />
 */
export const FilterInput = ({ input, value, onChange }: FilterInputProps) => {
    const toInputValue = (value: unknown): string =>
        isString(value) || isNumber(value) ? String(value) : ''

    const id = `filter-${input.key}`

    switch (input.type) {
        case 'text':
            return (
                <TableTextInput
                    id={id}
                    label={input.label}
                    value={toInputValue(value)}
                    placeholder={input.placeholder}
                    required={input.required}
                    onChange={(v) => onChange(input.key, v)}
                />
            )
        case 'number':
            return (
                <TableNumberInput
                    id={id}
                    label={input.label}
                    value={value as number | ''}
                    placeholder={input.placeholder}
                    required={input.required}
                    min={input.min}
                    max={input.max}
                    onChange={(v) => onChange(input.key, v)}
                />
            )
        case 'search':
            return (
                <TableSearchInput
                    id={id}
                    label={input.label}
                    value={toInputValue(value)}
                    placeholder={input.placeholder}
                    required={input.required}
                    onChange={(v) => onChange(input.key, v)}
                />
            )
        case 'date':
            return (
                <TableDateInput
                    id={id}
                    label={input.label}
                    value={toInputValue(value)}
                    required={input.required}
                    min={input.min}
                    max={input.max}
                    onChange={(v) => onChange(input.key, v)}
                />
            )
        case 'option':
            return (
                <TableSelectInput
                    id={id}
                    label={input.label}
                    value={toInputValue(value)}
                    options={input.options}
                    required={input.required}
                    onChange={(v) => onChange(input.key, v)}
                />
            )
        case 'checkbox':
            return (
                <TableCheckboxInput
                    id={id}
                    label={input.label}
                    checked={isTruthy(value)}
                    onChange={(v) => onChange(input.key, v)}
                />
            )
    }
}
