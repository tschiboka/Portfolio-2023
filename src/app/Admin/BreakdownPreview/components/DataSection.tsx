import { Heading } from '@common-ux'
import { Table } from '@common-ux/Table/Table'
import { StatCard } from './StatCard'
import { BreakdownPreviewStyles } from '../BreakdownPreview.styles'
import { BreakdownPreviewColumns } from '../BreakdownPreview.columns'
import { BreakdownPreviewTransformers } from '../BreakdownPreview.transformers'
import type { JSX } from 'react'
import type { SectionData } from '../BreakdownPreview.types'

type DataSectionProps = {
    title: string
    data: SectionData
    icon: JSX.Element
}

/**
 * One section of the preview: its two figures, then the per-path table behind them.
 *
 * @param props - the section's title, its data, and the icon that marks it.
 * @example
 * <DataSection title="Visits" data={breakdown.visits} icon={<Icon name="eye" />} />
 */
export const DataSection = ({ title, data, icon }: DataSectionProps) => (
    <>
        <Heading as="h3" style={BreakdownPreviewStyles.section.title}>
            {icon}
            {title}
        </Heading>
        <div
            style={{
                display: 'flex',
                gap: '10px',
                marginBottom: '16px',
            }}
        >
            <StatCard label="Today" value={data.todayCount} />
            <StatCard label="Total" value={data.totalCount} />
        </div>
        <Table
            style={BreakdownPreviewStyles.table.style}
            data={BreakdownPreviewTransformers.toRows(data)}
            columns={BreakdownPreviewColumns}
            emptyState="No data today"
            rowAriaLabel={title}
        />
    </>
)
