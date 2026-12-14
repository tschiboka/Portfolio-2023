import { useState } from 'react'
import { Table } from '@common-ux'
import { BreakdownTableColumns } from './BreakdownTable.columns'
import { BreakdownTableActions } from './BreakdownTable.actions'
import { BreakdownTableConstants } from './BreakdownTable.constants'
import { ActivityTypeLegend } from '../ActivityTypePill'
import { ActivityDetailsModal } from '../ActivityDetailsModal'
import type { TableControl } from '@common-ux'
import type { Nullable, VoidFunction } from '@common-utils'
import type { ActivityFeedContext, PageMeta } from '@common-types'
import type { BreakdownRow } from './BreakdownTable.types'

type BreakdownTableProps = {
    controller: TableControl
    data?: BreakdownRow[]
    meta?: PageMeta
    context?: ActivityFeedContext
    isLoading: boolean
    onRefresh: VoidFunction
}

/**
 * The activity table: its filters, its sorting and the feed it reads.
 *
 * @param props - the controller, the rows, and the refresh the section offers.
 * @example
 * <BreakdownTable controller={controller} data={rows} isLoading={false} onRefresh={refresh} />
 */
export const BreakdownTable = ({
    controller,
    data,
    meta,
    context,
    isLoading,
    onRefresh,
}: BreakdownTableProps) => {
    const [showDetails, setShowDetails] = useState<Nullable<BreakdownRow>>(null)

    return (
        <>
            <Table
                data={data}
                meta={meta}
                columns={BreakdownTableColumns}
                controller={controller}
                isLoading={isLoading}
                onRefresh={onRefresh}
                actions={BreakdownTableActions(setShowDetails)}
                enableColumnResize
                enableColumnReorder
                title={`${BreakdownTableConstants.name} (${meta?.totalItems ?? 0})`}
            >
                <Table.Info text="Shows recent activity across the site: visits, likes, messages, and errors. Use the filters above to narrow results by path, type, or date range." />
                <Table.Legend>
                    <ActivityTypeLegend summary={context} />
                </Table.Legend>
            </Table>
            {showDetails && (
                <ActivityDetailsModal row={showDetails} onClose={() => setShowDetails(null)} />
            )}
        </>
    )
}
