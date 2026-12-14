/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { useState, useCallback } from 'react'
import { Code, CodeText, Heading, Paragraph, Section, Table } from '@common-ux'
import { DateTime, Functions } from '@common-utils'
import { TablesMocks } from '../Tables.mocks'
import { TablesConfig } from '../Tables.config'
import { TablesCode } from '../Tables.code'
import type { Row } from '../Tables.types'

/**
 * The table story for refreshing the feed, and the loading state it shows while it does.
 *
 * @example
 * <RefreshLoading />
 */
export const RefreshLoading = () => {
    const [isLoading, setIsLoading] = useState(false)
    const [refreshKey, setRefreshKey] = useState(0)

    const handleRefresh = useCallback(() => {
        setIsLoading(true)
        setTimeout(() => {
            setRefreshKey((k) => k + 1)
            setIsLoading(false)
        }, DateTime.Units.Ms.fromSec(2))
    }, [])

    return (
        <>
            <Heading as="h2" id="refresh-loading">
                Refresh &amp; Loading
            </Heading>
            <Paragraph>
                The <CodeText>onRefresh</CodeText> prop adds a refresh button (↻) to the table
                header, next to the filter and download buttons. Clicking it fires the provided
                callback — typically used to refetch data from an API.
            </Paragraph>
            <Paragraph>
                The <CodeText>isLoading</CodeText> prop replaces the table body with animated
                skeleton bars matching the column count and page size, preventing layout shifts when
                data arrives. The skeleton uses <CodeText>table-layout: fixed</CodeText> to keep
                column widths stable between loading and loaded states.
            </Paragraph>
            <Section>
                <Heading as="h3">Refresh with Skeleton</Heading>
                <Paragraph>
                    Click the refresh button (↻) in the header to trigger a 1.5s simulated load. The
                    skeleton bars match the number of columns and the current page size.
                </Paragraph>
                <Table<Row>
                    title={`Refresh & Skeleton (${TablesMocks.rows.length} rows)`}
                    key={refreshKey}
                    ariaLabel="Table with refresh and skeleton loading"
                    data={isLoading ? [] : TablesMocks.rows}
                    columns={[
                        { header: 'Name', accessor: 'name' },
                        { header: 'Value', accessor: 'value' },
                        { header: 'Status', accessor: 'status', cell: TablesConfig.renderStatus },
                    ]}
                    isLoading={isLoading}
                    onRefresh={handleRefresh}
                    emptyState={undefined}
                    pagination={{
                        pageNumber: 1,
                        totalPages: 1,
                        pageSize: 5,
                        onPageChange: Functions.noop,
                        onPageSizeChange: Functions.noop,
                    }}
                />
                <Code language="tsx" content={TablesCode.RefreshLoading.refresh} />
            </Section>
            <Section>
                <Heading as="h3">isLoading with emptyState</Heading>
                <Paragraph>
                    When <CodeText>isLoading</CodeText> is <CodeText>true</CodeText>, the skeleton
                    takes precedence over <CodeText>emptyState</CodeText>. Once loading finishes and
                    the data is empty, <CodeText>emptyState</CodeText> is shown instead.
                </Paragraph>
                <Code language="tsx" content={TablesCode.RefreshLoading.isLoading} />
            </Section>
        </>
    )
}
