import { TableFilterConfig } from '../TableFilter'
import type { Filters } from './Table.hooks.spec.types'
import type { FilterDefinitions } from '../TableFilter'

const { buildText, buildNumber, buildCheckbox } = TableFilterConfig

/** Shared filter definitions for the table hooks specs. */
const filterDefs: FilterDefinitions<Filters> = {
    search: buildText({ label: 'Search' }),
    min: buildNumber({ label: 'Min' }),
    active: buildCheckbox({ label: 'Active' }),
}

export const TableHooksMocks = { filterDefs }
