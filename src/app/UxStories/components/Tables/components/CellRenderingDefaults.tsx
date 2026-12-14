/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { toUpper } from 'ramda'
import { isNull } from '@common-utils'
import { Code, CodeText, Heading, Paragraph, Section, Table } from '@common-ux'
import { TablesMocks } from '../Tables.mocks'
import { TablesConfig } from '../Tables.config'
import { TablesCode } from '../Tables.code'
import type { Nullable } from '@common-utils'
import type { Row } from '../Tables.types'

/**
 * The table story for what a cell falls back to when its column renders nothing.
 *
 * @example
 * <CellRenderingDefaults />
 */
export const CellRenderingDefaults = () => (
    <>
        <Heading as="h2" id="cell-rendering-defaults">
            Cell Rendering &amp; Defaults
        </Heading>
        <Paragraph>Custom cell renderers and fallback default values for missing data.</Paragraph>
        <Section>
            <Heading as="h3">Custom Cell Renderers</Heading>
            <Paragraph>
                Each column can provide a <CodeText>cell</CodeText> function that receives the cell
                value and returns a <CodeText>ReactNode</CodeText>. This enables rich formatting
                such as coloured <CodeText>Pill</CodeText> badges for statuses, styled value badges,
                or simple transforms like
                <CodeText>toUpper</CodeText>. Because the signature is{' '}
                <CodeText>(value) =&gt; ReactNode</CodeText>, point-free utility functions work out
                of the box.
            </Paragraph>
            <Table<Row>
                title="Custom Cell Renderers"
                ariaLabel="Table with custom cell renderers"
                data={TablesMocks.rows}
                columns={[
                    { header: 'Name', accessor: 'name', cell: toUpper },
                    { header: 'Value', accessor: 'value', cell: TablesConfig.renderBadge },
                    { header: 'Status', accessor: 'status', cell: TablesConfig.renderStatus },
                ]}
            />
            <Code language="tsx" content={TablesCode.CellRenderingDefaults.customRenderers} />
        </Section>
        <Section>
            <Heading as="h3">Default Values</Heading>
            <Paragraph>
                When a cell value is <CodeText>null</CodeText> or <CodeText>undefined</CodeText>,
                the table applies a fallback. If the column specifies a{' '}
                <CodeText>defaultValue</CodeText>, that value is rendered; otherwise a generic "-"
                placeholder appears. Note that empty strings (<CodeText>""</CodeText>) are{' '}
                <strong>not</strong> treated as missing — they render as blank cells. When a column
                has a custom <CodeText>cell</CodeText> renderer, the renderer always runs and the{' '}
                <CodeText>defaultValue</CodeText> is never consulted.
            </Paragraph>
            <Table<{
                label: string
                withDefault: Nullable<string>
                noDefault: Nullable<string>
                withRenderer: Nullable<string>
            }>
                title="Default Values"
                ariaLabel="Table demonstrating default value behaviour"
                data={[
                    {
                        label: 'Has value',
                        withDefault: 'Present',
                        noDefault: 'Present',
                        withRenderer: 'Present',
                    },
                    {
                        label: 'null',
                        withDefault: null,
                        noDefault: null,
                        withRenderer: null,
                    },
                    {
                        label: 'Empty string',
                        withDefault: '',
                        noDefault: '',
                        withRenderer: '',
                    },
                ]}
                columns={[
                    { header: 'Scenario', accessor: 'label' },
                    {
                        header: 'defaultValue: "N/A"',
                        accessor: 'withDefault',
                        defaultValue: 'N/A',
                    },
                    { header: 'No defaultValue', accessor: 'noDefault' },
                    {
                        header: 'cell renderer',
                        accessor: 'withRenderer',
                        cell: (v) => (
                            <em>{isNull(v) ? '(null received)' : String(v) || '(empty)'}</em>
                        ),
                    },
                ]}
            />
            <Code language="tsx" content={TablesCode.CellRenderingDefaults.defaultValues} />
        </Section>
    </>
)
