import type { TableColumns } from '@common-ux'
import type { VersionRow } from './VersionBadge.types'

// The two columns the deployment table shows: the property and its value.
export const VersionBadgeColumns: TableColumns<VersionRow> = [
    { header: '', accessor: 'prop' },
    { header: '', accessor: 'value' },
]
