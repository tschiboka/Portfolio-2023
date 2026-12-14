/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { Code, CodeText, Heading, Paragraph, Section, Table } from '@common-ux'
import { TablesConfig } from '../Tables.config'
import { TablesMocks } from '../Tables.mocks'
import { TablesCode } from '../Tables.code'
import type { ActionRow, Row } from '../Tables.types'

/**
 * The table story for the actions a row carries.
 *
 * @example
 * <Actions />
 */
export const Actions = () => (
    <>
        <Heading as="h2" id="actions">
            Actions
        </Heading>
        <Paragraph>
            Contextual row action menus with click handlers, links, filtering, disabled states, and
            colour variants.
        </Paragraph>
        <Section>
            <Heading as="h3">Actions Overview</Heading>
            <Paragraph>
                Rows can have a contextual action menu triggered by a vertical ellipsis button.
                Below is a summary of all available action features:
            </Paragraph>
            <Table<ActionRow>
                ariaLabel="Action features overview"
                data={TablesMocks.actionRows}
                columns={[
                    { header: 'Name', accessor: 'name' },
                    { header: 'Function', accessor: 'function' },
                ]}
                title="Action Features"
            />
        </Section>
        <Section>
            <Heading as="h3">isActionDisabled</Heading>
            <Paragraph>
                Columns can define <CodeText>isActionDisabled</CodeText> to disable the entire
                action menu for a row based on its data. The disabled row has the kebab button
                greyed out.
            </Paragraph>
            <Table<ActionRow>
                ariaLabel="Table with disabled action menu"
                data={TablesMocks.isActionDisabledData}
                columns={[
                    { header: 'Name', accessor: 'name' },
                    {
                        header: 'Function',
                        accessor: 'function',
                        isActionDisabled: ({ row }) => row.name === 'Disabled row',
                    },
                ]}
                actions={TablesConfig.clickAction}
                title="isActionDisabled"
            />
            <Code language="tsx" content={TablesCode.Actions.isActionDisabled} />
        </Section>
        <Section>
            <Heading as="h3">onClick</Heading>
            <Paragraph>
                An action with an <CodeText>onClick</CodeText> handler. Clicking the action triggers
                a callback that receives the row meta.
            </Paragraph>
            <Table<ActionRow>
                ariaLabel="Table with onClick action"
                data={TablesMocks.onClickData}
                columns={[
                    { header: 'Name', accessor: 'name' },
                    { header: 'Function', accessor: 'function' },
                ]}
                actions={TablesConfig.clickAction}
                title="onClick"
            />
            <Code language="tsx" content={TablesCode.Actions.onClick} />
        </Section>
        <Section>
            <Heading as="h3">href</Heading>
            <Paragraph>
                An action with an <CodeText>href</CodeText> function. The action navigates to a URL
                computed from the row data.
            </Paragraph>
            <Table<ActionRow>
                ariaLabel="Table with href action"
                data={TablesMocks.hrefData}
                columns={[
                    { header: 'Name', accessor: 'name' },
                    { header: 'Function', accessor: 'function' },
                ]}
                actions={TablesConfig.hrefAction}
                title="href"
            />
            <Code language="tsx" content={TablesCode.Actions.href} />
        </Section>
        <Section>
            <Heading as="h3">filter</Heading>
            <Paragraph>
                An action with a <CodeText>filter</CodeText> function. The action is hidden from the
                menu for rows that don&apos;t match the condition. When all actions are filtered out
                the menu button is disabled.
            </Paragraph>
            <Table<ActionRow>
                ariaLabel="Table with filtered action"
                data={TablesMocks.filterData}
                columns={[
                    { header: 'Name', accessor: 'name' },
                    { header: 'Function', accessor: 'function' },
                ]}
                actions={TablesConfig.filterAction}
                title="filter"
            />
            <Code language="tsx" content={TablesCode.Actions.filter} />
        </Section>
        <Section>
            <Heading as="h3">isDisabled</Heading>
            <Paragraph>
                An action with <CodeText>isDisabled</CodeText>. The action stays visible but is
                greyed out and unclickable for the matching row.
            </Paragraph>
            <Table<ActionRow>
                ariaLabel="Table with disabled action item"
                data={TablesMocks.isDisabledData}
                columns={[
                    { header: 'Name', accessor: 'name' },
                    { header: 'Function', accessor: 'function' },
                ]}
                actions={TablesConfig.disabledItemAction}
                title="isDisabled"
            />
            <Code language="tsx" content={TablesCode.Actions.isDisabled} />
        </Section>
        <Section>
            <Heading as="h3">Variants</Heading>
            <Paragraph>
                Actions support colour variants: <CodeText>primary</CodeText> (accent),{' '}
                <CodeText>secondary</CodeText> (dark accent), <CodeText>danger</CodeText> (error),
                and the default (neutral).
            </Paragraph>
            <Table<ActionRow>
                ariaLabel="Table with action variants"
                data={TablesMocks.variantData}
                columns={[
                    { header: 'Name', accessor: 'name' },
                    { header: 'Function', accessor: 'function' },
                ]}
                actions={TablesConfig.variantActions}
                title="Variants"
            />
            <Code language="tsx" content={TablesCode.Actions.variants} />
        </Section>
        <Section>
            <Heading as="h3">All Actions Combined</Heading>
            <Paragraph>
                A table combining all action features: <CodeText>onClick</CodeText>,{' '}
                <CodeText>href</CodeText>, <CodeText>filter</CodeText>,{' '}
                <CodeText>isDisabled</CodeText>, and variants in a single action menu.
            </Paragraph>
            <Table<Row>
                ariaLabel="Table with all action features"
                data={TablesMocks.rows}
                columns={[
                    { header: 'Name', accessor: 'name' },
                    { header: 'Status', accessor: 'status' },
                ]}
                actions={TablesConfig.allActions}
                title="All Actions Combined"
            />
            <Code language="tsx" content={TablesCode.Actions.allCombined} />
        </Section>
    </>
)
