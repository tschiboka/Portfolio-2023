import { useCallback, useEffect, useMemo, useState } from 'react'
import { Const } from '@common-ux/Const'
import { isDefined, isEmpty, Objects, Table } from '@common-utils'
import { TableUrlPersistenceHooks, TableUrlPersistenceUtils } from './TableUrlPersistence'
import type { Dictionary } from '@common-utils'
import type { FilterDefinitions } from './TableFilter'
import type { SortDirection, TableControl, TableState, UseTableConfig } from './Table.hooks.types'
import type { TableBreakpoint, TableFilteringInput } from './Table.types'

/**
 * The filters a table opens with, every one of them unset.
 *
 * @template TFilters - the filter shape the table declares.
 * @param filterDefs - the filters it may show, or nothing where it shows none.
 * @returns one empty value per declared filter.
 */
const getDefaultFilters = <TFilters extends Dictionary>(
    filterDefs?: FilterDefinitions<TFilters>,
): TFilters => {
    if (!isDefined(filterDefs)) return Objects.fromEntries<TFilters>([])
    return Objects.fromEntries<TFilters>(
        Object.entries(filterDefs).map(([key]) => [key, undefined]),
    )
}

/**
 * The table's behaviour: its filters, its sort, its params and the handlers it renders from.
 *
 * @template TFilters - the filter shape the table declares.
 * @template TParams - the params the table reads from the URL.
 * @param props - the filter definitions, the sorting config, and the column set.
 * @returns the controller the table renders from.
 */
const useTableController = <TFilters extends Dictionary, TParams = unknown>({
    filters: filterDefs,
    sorting: sortingConfig,
    pagination: paginationConfig,
    urlPersistence: urlPersistenceConfig,
    toParams,
}: UseTableConfig<TFilters, TParams>): TableControl<TFilters, TParams> => {
    const urlPersistence = TableUrlPersistenceHooks.useUrlState<TFilters>({
        filters: filterDefs,
        defaultSort: sortingConfig?.default ?? Table.Sorting.defaults,
        defaultPaging: {
            pageNumber: Table.Paging.defaults.pageNumber,
            pageSize: paginationConfig?.pageSize ?? Table.Paging.defaults.pageSize,
        },
        config: urlPersistenceConfig,
    })
    const urlState = urlPersistence.enabled ? urlPersistence.state : null

    const [state, setState] = useState<TableState<TFilters>>(() => ({
        filters: urlState?.filters ?? getDefaultFilters(filterDefs),
        sorting: urlState?.sorting ?? sortingConfig?.default ?? Table.Sorting.defaults,
        pagination: {
            pageNumber: urlState?.pagination.pageNumber ?? Table.Paging.defaults.pageNumber,
            pageSize:
                urlState?.pagination.pageSize ??
                paginationConfig?.pageSize ??
                Table.Paging.defaults.pageSize,
        },
    }))

    // Single commit point: apply a state transition and persist it (once) when enabled.
    // `replace` mirrors the URL history mode: filter apply/reset pushes (Back restores the
    // filtered state); sort/page replace (no granular history).
    const commit = useCallback(
        (transition: (prev: TableState<TFilters>) => TableState<TFilters>, replace = true) =>
            setState((prev) => {
                const next = transition(prev)
                if (urlPersistence.enabled) urlPersistence.persist(next, replace)
                return next
            }),
        [urlPersistence],
    )

    // Two-way sync: when the URL changes externally (back/forward, nav, manual URL edits)
    // without a `commit`, mirror the URL-derived state back in. Our own persist echo already
    // matches `state`, so `compareStates` makes this a no-op for it. `prev` is read functionally
    // so `state` is not a dependency.
    useEffect(() => {
        if (!urlPersistence.enabled || !urlState) return
        // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is the external source of truth being mirrored in
        setState((prev) =>
            TableUrlPersistenceUtils.compareStates(prev, urlState) ? prev : urlState,
        )
    }, [urlState, urlPersistence.enabled, urlPersistence])

    const { sorting: sort, pagination } = state
    const { pageNumber, pageSize } = pagination

    const handleFilter = useCallback(
        (values: Dictionary) =>
            commit(
                (prev) => ({
                    ...prev,
                    filters: { ...prev.filters, ...values },
                    pagination: {
                        ...prev.pagination,
                        pageNumber: Table.Paging.defaults.pageNumber,
                    },
                }),
                false,
            ),
        [commit],
    )

    const handleSortChange = useCallback(
        (column: string, direction: SortDirection) =>
            commit((prev) => ({
                ...prev,
                sorting: { column, direction },
                pagination: { ...prev.pagination, pageNumber: Table.Paging.defaults.pageNumber },
            })),
        [commit],
    )

    const handlePageChange = useCallback(
        (p: number) =>
            commit((prev) => ({
                ...prev,
                pagination: { ...prev.pagination, pageNumber: p },
            })),
        [commit],
    )

    const handlePageSizeChange = useCallback(
        (size: number) =>
            commit((prev) => ({
                ...prev,
                pagination: { pageNumber: Table.Paging.defaults.pageNumber, pageSize: size },
            })),
        [commit],
    )

    const pageSizeOptions = paginationConfig?.pageSizeOptions

    const filterInputs: TableFilteringInput[] = useMemo(() => {
        if (!filterDefs) return []
        return Object.entries(filterDefs).map(([key, config]) => ({
            key,
            label: config.label,
            type: config.type,
            ...Objects.pick(config, ['placeholder', 'options', 'min', 'max', 'required', 'span']),
        })) as TableFilteringInput[]
    }, [filterDefs])

    const params = useMemo(() => toParams(state), [state, toParams])

    return {
        state,
        params,
        sorting: {
            column: sort.column,
            direction: sort.direction,
            onSortChange: handleSortChange,
        },
        pagination: {
            pageNumber,
            pageSize,
            pageSizeOptions,
            onPageChange: handlePageChange,
            onPageSizeChange: handlePageSizeChange,
        },
        filtering: {
            inputs: filterInputs,
            values: state.filters,
            onFilter: handleFilter,
        },
    }
}

/**
 * Which of the table's breakpoints the viewport is below.
 *
 * @param breakpoints - the breakpoints the columns declare.
 * @returns whether one is hidden, and the set of them.
 */
const useHiddenBreakpoints = (breakpoints: TableBreakpoint[]) => {
    const isHidden = (bp: TableBreakpoint) => window.innerWidth < Const.Breakpoint[bp]
    const getHidden = () => new Set(breakpoints.filter(isHidden))
    const [hidden, setHidden] = useState(getHidden())

    useEffect(() => {
        if (isEmpty(breakpoints)) return

        const mediaQueries = breakpoints.map((bp) =>
            window.matchMedia(`(min-width: ${Const.Breakpoint[bp]}px)`),
        )

        const update = () => setHidden(getHidden())
        mediaQueries.forEach((mediaQuery) => mediaQuery.addEventListener('change', update))
        return () =>
            mediaQueries.forEach((mediaQuery) => mediaQuery.removeEventListener('change', update))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []) // columns are static — listeners set up once on mount

    return Array.from(hidden)
}

export const TableHooks = { useHiddenBreakpoints, useTableController }
