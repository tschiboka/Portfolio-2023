import { screen } from '@testing-library/react'
import { Test } from '@common-ux/Test'
import { TableMocks } from './Table.mocks'
import { TableTestUtils } from './Table.spec.utils'
import { TableUtils } from '../Table.utils'
import type { ElementRow, RichDetails, RichRow } from './Table.spec.types'
import type { CellMeta, CellValue, TableColumn } from '../Table.types'

const { getCellContent } = TableUtils
const { richColumns, richDetails, richRow } = TableMocks

describe('Table — Row Values', () => {
    describe('Rows carrying data that is not drawn directly', () => {
        it('should render its columns while the row carries an object field', () => {
            Test.Table.Set.mock<RichRow>({
                ariaLabel: 'test',
                data: [richRow],
                columns: richColumns,
            })
            expect(screen.getByText('Alpha')).toBeInTheDocument()
            expect(screen.getByText('42')).toBeInTheDocument()
        })

        it('should not print the object field anywhere on its own', () => {
            Test.Table.Set.mock<RichRow>({
                ariaLabel: 'test',
                data: [richRow],
                columns: richColumns,
            })
            expect(screen.queryByText(richDetails.note)).not.toBeInTheDocument()
        })

        it('should render one row per entry whatever each entry carries', () => {
            Test.Table.Set.mock<RichRow>({
                ariaLabel: 'test',
                data: [richRow, { ...richRow, id: '2', name: 'Beta' }],
                columns: richColumns,
            })
            expect(screen.getAllByRole('row')).toHaveLength(3)
            expect(screen.getByText('Beta')).toBeInTheDocument()
        })

        it('should let a column render its own content from the object', () => {
            const columns: TableColumn<RichRow>[] = [
                ...richColumns,
                {
                    header: 'Note',
                    accessor: 'details',
                    cell: (value) => <span>{(value as RichDetails).note}</span>,
                },
            ]
            Test.Table.Set.mock<RichRow>({ ariaLabel: 'test', data: [richRow], columns })
            expect(screen.getByText(richDetails.note)).toBeInTheDocument()
        })

        it('should hand the cell renderer the object untouched', () => {
            const cell = vi.fn((_value: CellValue<RichRow>, meta: CellMeta<RichRow>) => (
                <span>{(meta.cell as RichDetails).note}</span>
            ))
            const columns: TableColumn<RichRow>[] = [{ header: 'Note', accessor: 'details', cell }]
            Test.Table.Set.mock<RichRow>({ ariaLabel: 'test', data: [richRow], columns })

            const [value, meta] = cell.mock.calls[0]
            expect(value).toBe(richDetails)
            expect(meta.cell).toBe(richDetails)
            expect(meta.row).toBe(richRow)
        })

        it('should hand an action the whole row, payload included', async () => {
            const onClick = vi.fn()
            Test.Table.Set.mock<RichRow>({
                ariaLabel: 'test',
                data: [richRow],
                columns: richColumns,
                actions: [{ id: 'open', label: 'Open', onClick }],
            })
            await Test.Table('test').Do.clickAction('Open')

            expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ row: richRow }))
        })

        it('should let an action filter read the payload', () => {
            const filter = vi.fn(() => true)
            Test.Table.Set.mock<RichRow>({
                ariaLabel: 'test',
                data: [richRow],
                columns: richColumns,
                actions: [{ id: 'open', label: 'Open', filter }],
            })

            expect(filter).toHaveBeenCalledWith(expect.objectContaining({ row: richRow }))
            expect(Test.Table('test').Get.actionButton()).toBeInTheDocument()
        })

        it('should still pick a row by id when the row carries a payload', () => {
            Test.Table.Set.mock<RichRow>({
                ariaLabel: 'test',
                data: [richRow],
                columns: richColumns,
                selection: {
                    mode: 'single',
                    getRowId: (row) => row.id,
                    selectedRowIds: [],
                    onChange: vi.fn(),
                },
            })

            expect(Test.Table('test').Get.selectRow(1)).toBeInTheDocument()
        })

        it('should show the payload in an expanded row through its column renderer', async () => {
            const columns: TableColumn<RichRow>[] = [
                ...richColumns,
                {
                    header: 'Note',
                    accessor: 'details',
                    cell: (value) => <span>{(value as RichDetails).note}</span>,
                    breakpoint: '2xl',
                },
            ]
            Test.Table.Set.mock<RichRow>({ ariaLabel: 'test', data: [richRow], columns })
            await Test.Table('test').Do.expandRow()

            expect(Test.Table('test').Get.expandedRow(1)).toHaveTextContent(richDetails.note)
        })
    })

    describe('Values React cannot draw without a renderer', () => {
        it('should show the dash for an object value', () => {
            const columns: TableColumn<RichRow>[] = [{ header: 'Note', accessor: 'details' }]
            Test.Table.Set.mock<RichRow>({ ariaLabel: 'test', data: [richRow], columns })
            expect(TableTestUtils.getCellTexts()).toEqual(['-'])
        })

        it('should show the column default for an object value', () => {
            const columns: TableColumn<RichRow>[] = [
                { header: 'Note', accessor: 'details', defaultValue: 'N/A' },
            ]
            Test.Table.Set.mock<RichRow>({ ariaLabel: 'test', data: [richRow], columns })
            expect(TableTestUtils.getCellTexts()).toEqual(['N/A'])
        })

        it('should show the dash for a boolean value', () => {
            const columns: TableColumn<RichRow>[] = [{ header: 'Active', accessor: 'active' }]
            Test.Table.Set.mock<RichRow>({ ariaLabel: 'test', data: [richRow], columns })
            expect(TableTestUtils.getCellTexts()).toEqual(['-'])
        })

        it('should show the dash for a date value', () => {
            const columns: TableColumn<RichRow>[] = [{ header: 'Seen', accessor: 'seen' }]
            Test.Table.Set.mock<RichRow>({ ariaLabel: 'test', data: [richRow], columns })
            expect(TableTestUtils.getCellTexts()).toEqual(['-'])
        })

        it('should draw an array of text as React does', () => {
            const columns: TableColumn<RichRow>[] = [{ header: 'Tags', accessor: 'tags' }]
            Test.Table.Set.mock<RichRow>({ ariaLabel: 'test', data: [richRow], columns })
            expect(screen.getAllByRole('cell')[0]).toHaveTextContent('one')
            expect(screen.getAllByRole('cell')[0]).toHaveTextContent('two')
        })

        it('should show the dash for an array holding an object', () => {
            const columns: TableColumn<RichRow>[] = [{ header: 'Mixed', accessor: 'mixed' }]
            Test.Table.Set.mock<RichRow>({ ariaLabel: 'test', data: [richRow], columns })
            expect(TableTestUtils.getCellTexts()).toEqual(['-'])
        })

        it('should draw a number, zero included', () => {
            const columns: TableColumn<RichRow>[] = [{ header: 'Score', accessor: 'score' }]
            Test.Table.Set.mock<RichRow>({
                ariaLabel: 'test',
                data: [{ ...richRow, score: 0 }],
                columns,
            })
            expect(TableTestUtils.getCellTexts()).toEqual(['0'])
        })

        it('should draw a React element stored as a value', () => {
            const columns: TableColumn<ElementRow>[] = [{ header: 'Badge', accessor: 'badge' }]
            Test.Table.Set.mock<ElementRow>({
                ariaLabel: 'test',
                data: [{ name: 'Alpha', badge: <em>new</em> }],
                columns,
            })
            expect(screen.getByText('new').tagName).toBe('EM')
        })
    })

    describe('getCellContent utility', () => {
        it('should return the dash for an object value', () => {
            const result = getCellContent({
                col: { header: 'Note', accessor: 'details' },
                row: richRow,
                index: 0,
                data: [richRow],
            })
            expect(result).toBe('-')
        })

        it('should return the column default for an object value', () => {
            const result = getCellContent({
                col: { header: 'Note', accessor: 'details', defaultValue: 'none' },
                row: richRow,
                index: 0,
                data: [richRow],
            })
            expect(result).toBe('none')
        })

        it('should return what the cell renderer makes of an object value', () => {
            const result = getCellContent({
                col: {
                    header: 'Note',
                    accessor: 'details',
                    cell: (value) => (value as RichDetails).note,
                },
                row: richRow,
                index: 0,
                data: [richRow],
            })
            expect(result).toBe(richDetails.note)
        })

        it('should return the dash for a boolean value', () => {
            const result = getCellContent({
                col: { header: 'Active', accessor: 'active' },
                row: richRow,
                index: 0,
                data: [richRow],
            })
            expect(result).toBe('-')
        })

        it('should return zero for a zero value', () => {
            const result = getCellContent({
                col: { header: 'Score', accessor: 'score' },
                row: { ...richRow, score: 0 },
                index: 0,
                data: [richRow],
            })
            expect(result).toBe(0)
        })

        it('should return an element value as it stands', () => {
            const badge = <em>new</em>
            const row: ElementRow = { name: 'Alpha', badge }
            const result = getCellContent({
                col: { header: 'Badge', accessor: 'badge' },
                row,
                index: 0,
                data: [row],
            })
            expect(result).toBe(badge)
        })

        it('should return the dash for a nested object inside an array', () => {
            const result = getCellContent({
                col: { header: 'Mixed', accessor: 'mixed' },
                row: richRow,
                index: 0,
                data: [richRow],
            })
            expect(result).toBe('-')
        })
    })
})
