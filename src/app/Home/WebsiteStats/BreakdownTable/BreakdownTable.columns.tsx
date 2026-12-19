import { CodeText } from '@common-ux'
import { BreakdownTableUtils } from './BreakdownTable.utils'
import { ActivityTypePill } from '../ActivityTypePill'
import type { ActivityType } from '@api/app'
import type { TableColumns } from '@common-ux'
import type { BreakdownRow } from './BreakdownTable.types'

export const BreakdownTableColumns: TableColumns<BreakdownRow> = [
    {
        header: 'Date',
        accessor: 'datetime',
        cell: (cell) => BreakdownTableUtils.formatDate(String(cell)),
        isSortable: true,
    },
    {
        header: 'Type',
        accessor: 'type',
        cell: (type) => <ActivityTypePill type={type as ActivityType} />,
        isSortable: true,
    },
    {
        header: 'Path',
        accessor: 'path',
        cell: (path) => <CodeText>{path}</CodeText>,
        isSortable: true,
        breakpoint: 'sm',
    },
]
