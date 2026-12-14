import type {
    TextFilterConfig,
    SelectFilterConfig,
    DateFilterConfig,
    NumberFilterConfig,
    SearchFilterConfig,
    CheckboxFilterConfig,
} from './TableFilter.types'

const buildText = (config: Omit<TextFilterConfig, 'type'>): TextFilterConfig => ({
    type: 'text',
    ...config,
})

const buildSelect = (config: Omit<SelectFilterConfig, 'type'>): SelectFilterConfig => ({
    type: 'option',
    ...config,
})

const buildDate = (config: Omit<DateFilterConfig, 'type'>): DateFilterConfig => ({
    type: 'date',
    ...config,
})

const buildNumber = (config: Omit<NumberFilterConfig, 'type'>): NumberFilterConfig => ({
    type: 'number',
    ...config,
})

const buildSearch = (config: Omit<SearchFilterConfig, 'type'>): SearchFilterConfig => ({
    type: 'search',
    ...config,
})

const buildCheckbox = (config: Omit<CheckboxFilterConfig, 'type'>): CheckboxFilterConfig => ({
    type: 'checkbox',
    ...config,
})

export const TableFilterConfig = {
    buildText,
    buildSelect,
    buildDate,
    buildNumber,
    buildSearch,
    buildCheckbox,
}
