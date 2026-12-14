import { TableHooks } from '@common-ux'
import { BreakdownTableFilters } from './BreakdownTable.filters'
import { BreakdownTableTransformers } from './BreakdownTable.transformers'
import type { GetActivityFeedQuery } from '@common-types'
import type { ActivityFiltersData } from './BreakdownTable.types'

/**
 * The table's state, and the feed it asks for.
 *
 * @returns what the section renders from.
 */
const useTable = () =>
    TableHooks.useTableController<ActivityFiltersData, GetActivityFeedQuery>({
        filters: BreakdownTableFilters,
        sorting: { default: { column: 'datetime', direction: 'desc' } },
        urlPersistence: { namespace: 'breakdown' },
        toParams: BreakdownTableTransformers.Get,
    })

export const BreakdownTableHooks = { useTable }
