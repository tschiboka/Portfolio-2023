import { TableFilterConfig } from '../../TableFilter'
import type { Filters } from './TableUrlPersistence.spec.types'
import type { FilterDefinitions } from '../../TableFilter'
import type { TablePagingState, TableSortingState } from '../../Table.hooks.types'

const { buildText, buildNumber, buildCheckbox } = TableFilterConfig

const filterDefs: FilterDefinitions<Filters> = {
    search: buildText({ label: 'Search' }),
    min: buildNumber({ label: 'Min' }),
    active: buildCheckbox({ label: 'Active' }),
}

const defaultSort: TableSortingState = { column: 'datetime', direction: 'asc' }
const defaultPaging: TablePagingState = { pageNumber: 1, pageSize: 10 }

const makeFilterState = (search?: string, min?: number, active = false): Filters => ({
    search,
    min,
    active,
})

const buildNextState = (
    overrides: Partial<{
        filters: Filters
        sorting: TableSortingState
        pagination: TablePagingState
    }> = {},
) => ({
    filters: makeFilterState(),
    sorting: defaultSort,
    pagination: defaultPaging,
    ...overrides,
})

export const TableUrlPersistenceMocks = {
    filterDefs,
    defaultSort,
    defaultPaging,
    makeFilterState,
    buildNextState,
}
