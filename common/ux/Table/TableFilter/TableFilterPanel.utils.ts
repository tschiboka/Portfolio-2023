import type { FilterValues } from './TableFilterPanel.types'
import type { TableFilteringInput } from '../Table.types'

/**
 * The value a filter holds before anyone touches it.
 *
 * @param input - the filter whose type decides the shape.
 * @returns the empty value that type starts at.
 */
const getDefaultValue = (input: TableFilteringInput): unknown => {
    switch (input.type) {
        case 'checkbox':
            return false
        case 'option':
            return ''
        default:
            return ''
    }
}

/**
 * The value every declared filter starts at.
 *
 * @param inputs - the filters the table declares.
 * @returns one default per filter, keyed by its own key.
 */
const buildDefaults = (inputs: TableFilteringInput[]): FilterValues =>
    Object.fromEntries(inputs.map((i) => [i.key, getDefaultValue(i)]))

/**
 * The values a panel renders from, every unset one filled with its filter's default, so each
 * control stays controlled.
 *
 * @param inputs - the filters the table declares.
 * @param values - the values it was handed, which may leave some unset.
 * @returns every value set, nothing left undefined.
 */
const normalizeValues = (inputs: TableFilteringInput[], values: FilterValues): FilterValues =>
    Object.fromEntries(
        inputs.map((input) => [input.key, values[input.key] ?? getDefaultValue(input)]),
    )

export const TableFilterPanelUtils = { getDefaultValue, buildDefaults, normalizeValues }
