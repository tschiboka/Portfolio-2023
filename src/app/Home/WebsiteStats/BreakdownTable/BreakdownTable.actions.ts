import { TableAction } from '@common-ux'
import { ActivityDetailsModalUtils } from '../ActivityDetailsModal'
import type { Nullable } from '@common-utils'
import type { BreakdownRow } from './BreakdownTable.types'

export const BreakdownTableActions = (
    setDetailRow: (row: Nullable<BreakdownRow>) => void,
): TableAction<BreakdownRow>[] => [
    {
        id: 'details',
        label: 'Details',
        onClick: ({ row }) => setDetailRow(row),
        filter: ({ row }) => ActivityDetailsModalUtils.hasDetails(row.type),
    },
]
