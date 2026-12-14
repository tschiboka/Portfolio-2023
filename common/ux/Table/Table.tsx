import { isValidElement, useCallback, useEffect, useId, useRef, useState } from 'react'
import { BsInfoCircle, BsSliders2, BsArrowClockwise } from 'react-icons/bs'
import { hasLength, isNonEmpty, TableConstants } from '@common-utils'
import { TableHooks } from './Table.hooks'
import { TableBody } from './TableBody'
import { TableHead } from './TableHead'
import { TableFilterPanel } from './TableFilter'
import { TablePagination } from './TablePagination'
import { TableDownloadButton } from './TableDownloadButton'
import { TableSkeleton } from './TableSkeleton'
import { TableSlots, TableSlotsUtils } from './TableSlots'
import { Overlay } from '../Overlay'
import type { ReactNode } from 'react'
import type { Dictionary, Optional } from '@common-utils'
import type { TableFilterPanelHandle } from './TableFilter'
import type { Table as TableProps, TableColumns } from './Table.types'
import './Table.styles.css'

/**
 * The table: the columns it declares, the rows it holds, and the parts a caller places around them.
 *
 * @template TData - the type each row holds.
 * @template TContext - what a cell is given besides the row.
 * @param props - the columns, the data, and how the table is read and paged.
 * @example
 * <Table columns={columns} data={rows} ariaLabel="Visits" />
 */
export const Table = Object.assign(
    <TData extends Dictionary<ReactNode>, TContext = unknown>({
        id,
        title,
        data = [] as TData[],
        children,
        onRefresh,
        ariaLabel,
        className,
        style,
        columns: columnsProp,
        context,
        rowAriaLabel,
        emptyState,
        isLoading,
        rowVariant,
        selection,
        enableColumnResize,
        enableColumnReorder,
        onColumnResize,
        onColumnReorder,
        controller,
        meta,
        download,
        sorting: sortingProp,
        filtering: filteringProp,
        pagination: paginationProp,
        actions: actionsProp,
    }: TableProps<TData, TContext>) => {
        const { slot: headerSlot } = TableSlotsUtils.extractSlot(children, 'Table.Header')
        const { slot: infoSlot } = TableSlotsUtils.extractSlot(children, 'Table.Info')
        const { slot: legendSlot } = TableSlotsUtils.extractSlot(children, 'Table.Legend')

        const sorting = (controller?.sorting ?? sortingProp) as TableProps<
            TData,
            TContext
        >['sorting']
        const filtering = controller?.filtering ?? filteringProp
        const pagination = controller?.pagination ?? paginationProp

        const [columns, setColumns] = useState<TableColumns<TData, TContext>>(columnsProp)
        const [infoOpen, setInfoOpen] = useState(false)
        const [rowHeight, setRowHeight] = useState<Optional<number>>(undefined)
        const [filtersOpen, setFiltersOpen] = useState(false)
        const [prevColumnsProp, setPrevColumnsProp] = useState(columnsProp)
        const tableRef = useRef<HTMLTableElement>(null)
        const filterPanelRef = useRef<TableFilterPanelHandle>(null)

        const hasActions = isNonEmpty(actionsProp)
        const breakpoints = columns.flatMap((col) => (col.breakpoint ? [col.breakpoint] : []))
        const hiddenBreakpoints = TableHooks.useHiddenBreakpoints(breakpoints)
        const hasHiddenColumns = isNonEmpty(hiddenBreakpoints)
        const hiddenColumns = columns.filter((col) => hiddenBreakpoints.includes(col.breakpoint!))
        const autoId = useId()
        const baseId = id ?? autoId
        const titleId = title ? `${baseId}-title` : undefined
        const filterPanelId = `${baseId}-filters`
        const hasHeader = headerSlot || title || infoSlot || onRefresh || filtering || download
        const resolvedEmptyState = emptyState

        // Measure a non-first row height for stable skeleton (avoids :first-child extra padding skew)
        useEffect(() => {
            if (!isLoading && tableRef.current) {
                const rows = tableRef.current.querySelectorAll('tbody tr')
                const targetRow = hasLength(rows) ? rows[1] : rows[0]
                if (targetRow) {
                    const h = targetRow.getBoundingClientRect().height
                    if (h !== rowHeight) setRowHeight(h)
                }
            }
        }, [isLoading, rowHeight])

        // Sync internal columns when the prop reference changes (e.g. new data load)
        if (columnsProp !== prevColumnsProp) {
            setPrevColumnsProp(columnsProp)
            setColumns(columnsProp)
        }

        const handleColumnResize = useCallback(
            (index: number, width: number) => onColumnResize?.(index, width),
            [onColumnResize],
        )

        const handleColumnReorder = useCallback(
            (from: number, to: number) => {
                setColumns((prev) => {
                    const next = [...prev]
                    const [moved] = next.splice(from, 1)
                    next.splice(to, 0, moved)
                    return next
                })
                onColumnReorder?.(from, to)
            },
            [onColumnReorder],
        )

        return (
            <div
                id={id}
                role="region"
                aria-label={titleId ? undefined : ariaLabel}
                aria-labelledby={titleId}
                className={`table-container ${className || ''}`}
                style={style}
            >
                {hasHeader && (
                    <div className="table-header">
                        <div className="table-header__start">
                            <div className="table-title-row">
                                {title && <h2 id={titleId}>{title}</h2>}
                                {infoSlot && (
                                    <button
                                        type="button"
                                        className="table-info-btn"
                                        aria-label="More information"
                                        onClick={() => setInfoOpen(true)}
                                    >
                                        <BsInfoCircle />
                                    </button>
                                )}
                            </div>
                            {headerSlot}
                        </div>
                        <div className="table-header__end">
                            {filtering && filtersOpen && (
                                <>
                                    <button
                                        type="button"
                                        className="table-filter-submit"
                                        aria-label="Apply filters"
                                        onClick={() => filterPanelRef.current?.submit()}
                                    >
                                        Filter
                                    </button>
                                    <button
                                        type="button"
                                        className="table-filter-reset"
                                        aria-label="Reset filters"
                                        onClick={() => filterPanelRef.current?.reset()}
                                    >
                                        Reset
                                    </button>
                                </>
                            )}
                            {filtering && (
                                <button
                                    type="button"
                                    className={`table-filter-btn${filtersOpen ? ' active' : ''}`}
                                    aria-label="Toggle filters"
                                    aria-expanded={filtersOpen}
                                    aria-controls={filterPanelId}
                                    onClick={() => setFiltersOpen((o) => !o)}
                                >
                                    <BsSliders2 />
                                </button>
                            )}
                            {onRefresh && (
                                <button
                                    type="button"
                                    className="table-filter-btn"
                                    aria-label="Refresh data"
                                    onClick={onRefresh}
                                >
                                    <BsArrowClockwise />
                                </button>
                            )}
                            {download && <TableDownloadButton download={download} data={data} />}
                        </div>
                    </div>
                )}
                {legendSlot && <div className="table-legend">{legendSlot}</div>}
                {filtering && filtersOpen && (
                    <TableFilterPanel
                        ref={filterPanelRef}
                        id={filterPanelId}
                        filtering={filtering}
                    />
                )}
                <div className="table-scroll-wrapper">
                    <table
                        ref={tableRef}
                        aria-label={titleId ? undefined : ariaLabel}
                        aria-labelledby={titleId}
                        style={{
                            ...style,
                            ...(enableColumnResize ? { tableLayout: 'fixed' } : {}),
                        }}
                    >
                        <TableHead
                            columns={columns}
                            hasBreakpoints={hasHiddenColumns}
                            hasActions={hasActions}
                            selection={selection}
                            sorting={sorting}
                            data={data}
                            context={context}
                            onColumnResize={enableColumnResize ? handleColumnResize : undefined}
                            onColumnReorder={enableColumnReorder ? handleColumnReorder : undefined}
                        />
                        {isLoading ? (
                            <tbody>
                                <TableSkeleton
                                    cols={columns.length}
                                    rows={pagination?.pageSize ?? TableConstants.skeletonRows}
                                    rowHeight={rowHeight}
                                />
                            </tbody>
                        ) : (
                            <TableBody
                                data={data}
                                columns={columns}
                                context={context}
                                rowAriaLabel={rowAriaLabel}
                                hasBreakpoints={hasHiddenColumns}
                                hiddenColumns={hiddenColumns}
                                actions={actionsProp ?? []}
                                emptyState={resolvedEmptyState}
                                rowVariant={rowVariant}
                                selection={selection}
                            />
                        )}
                    </table>
                </div>
                {pagination && (
                    <TablePagination
                        {...pagination}
                        totalPages={meta?.totalPages ?? pagination.totalPages ?? 1}
                        totalItems={meta?.totalItems ?? pagination.totalItems}
                    />
                )}
                {infoOpen && infoSlot && isValidElement(infoSlot) && (
                    <Overlay.Modal
                        ariaLabel="Table information"
                        title="Table Information"
                        message={(infoSlot.props as { text?: string }).text ?? ''}
                        onClose={() => setInfoOpen(false)}
                    />
                )}
            </div>
        )
    },
    {
        Header: TableSlots.Header,
        Info: TableSlots.Info,
        Legend: TableSlots.Legend,
        Filters: TableSlots.Filters,
        Download: TableSlots.Download,
        Empty: TableSlots.Empty,
    },
)
