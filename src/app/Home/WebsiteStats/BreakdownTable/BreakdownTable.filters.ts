import { TableFilterConfig } from '@common-ux'
import type { FilterConfig } from '@common-ux/Table/TableFilter'
import type { Dictionary } from '@common-utils'

export const BreakdownTableFilters: Dictionary<FilterConfig> = {
    path: TableFilterConfig.buildText({ label: 'Path', placeholder: 'Filter by path...' }),
    type: TableFilterConfig.buildSelect({
        label: 'Type',
        options: [
            { label: 'Visit', value: 'visit' },
            { label: 'Like', value: 'like' },
            { label: 'Message', value: 'message' },
            { label: 'Error', value: 'error' },
        ],
    }),
    dateFrom: TableFilterConfig.buildDate({ label: 'From' }),
    dateTo: TableFilterConfig.buildDate({ label: 'To' }),
}
