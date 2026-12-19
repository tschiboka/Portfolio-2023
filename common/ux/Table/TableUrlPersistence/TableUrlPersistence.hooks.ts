import { useCallback, useMemo } from 'react'
import { useInRouterContext, useSearchParams } from 'react-router-dom'
import { isDefined, Objects, Url, Numbers } from '@common-utils'
import { TableUrlPersistenceConfig } from './TableUrlPersistence.config'
import type { Dictionary, Optional, Nullable } from '@common-utils'
import type { TableUrlPersistence, UseTableUrlPersistenceArgs } from './TableUrlPersistence.types'
import type { TableSortingState, TableState } from '../Table.hooks.types'
import type { FilterConfig, FilterDefinitions } from '../TableFilter'

/**
 * The filter values the query string carries, read back under their namespaced keys.
 *
 * @template TFilters - the filter shape the table declares.
 * @param params - the query string the values are read from.
 * @param filterDefs - the filters it may show, or nothing where it shows none.
 * @param namespace - the prefix the keys carry, where one was given.
 * @returns one value per declared filter, unset where the query string omits it.
 */
const readFilterValues = <TFilters extends Dictionary>(
    params: URLSearchParams,
    filterDefs: Optional<FilterDefinitions<TFilters>>,
    namespace: Optional<string>,
): TFilters => {
    if (!isDefined(filterDefs)) return Objects.fromEntries<TFilters>([])
    return Objects.fromEntries<TFilters>(
        Object.entries<FilterConfig>(filterDefs).map(([key, config]) => {
            const raw = params.get(Url.Params.build(namespace, config.urlKey ?? key))
            return [key, TableUrlPersistenceConfig.buildCodec(config).decode(raw)]
        }),
    )
}

/**
 * The query string the filter values are written into, leaving every other parameter alone.
 *
 * @template TFilters - the filter shape the table declares.
 * @param params - the query string it starts from.
 * @param filters - the values to write.
 * @param filterDefs - the filters it may write, or nothing where it writes none.
 * @param namespace - the prefix the keys carry, where one was given.
 * @returns a new query string carrying the values.
 */
const writeFilterValues = <TFilters extends Dictionary>(
    params: URLSearchParams,
    filters: TFilters,
    filterDefs: Optional<FilterDefinitions<TFilters>>,
    namespace: Optional<string>,
): URLSearchParams => {
    if (!isDefined(filterDefs)) return params
    // Pure: builds a new params from the input, mutating only the local accumulator.
    return Object.entries(filters).reduce((acc, [key, value]) => {
        const config: Optional<FilterConfig> = filterDefs[key]
        if (!isDefined(config)) return acc
        const builtKey = Url.Params.build(namespace, config.urlKey ?? key)
        const encoded = TableUrlPersistenceConfig.buildCodec(config).encode(value)
        if (isDefined(encoded)) acc.set(builtKey, encoded)
        else
            // Empty/unset encodes to undefined — remove any stale key so a reset clears the URL.
            acc.delete(builtKey)

        return acc
    }, new URLSearchParams(params))
}

/**
 * The table's state, kept in the URL so a reload or a shared link keeps it.
 *
 * @template TFilters - the filter shape the table declares.
 * @param props - the filters, the defaults, and the config that names the params.
 * @returns the state it reads, and the writer that puts it in the address.
 */
const useUrlState = <TFilters extends Dictionary>({
    filters: filterDefs,
    defaultSort,
    defaultPaging,
    config,
}: UseTableUrlPersistenceArgs<TFilters>): TableUrlPersistence<TFilters> => {
    const inRouter = useInRouterContext()
    // Opt-in by declaration: persistence is off unless the `urlPersistence` config is provided
    // (then `enabled` defaults true). Omitting it entirely keeps the URL untouched.
    const enabled = isDefined(config) && (config.enabled ?? true) && inRouter
    const namespace = config?.namespace

    // useInRouterContext() is constant for the component's lifetime (router context is static),
    // so this conditional is stable — a safe, deliberate exception to the rules-of-hooks rule.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [searchParams, setSearchParams] = inRouter ? useSearchParams() : [null, null]

    const state = useMemo<Nullable<TableState<TFilters>>>(() => {
        if (!enabled || !searchParams) return null
        const sortBy = searchParams.get(Url.Params.build(namespace, 'sortBy'))
        const dir = searchParams.get(Url.Params.build(namespace, 'dir'))
        const page =
            Numbers.Optional.toNumber(
                searchParams.get(Url.Params.build(namespace, 'pageNumber')),
            ) ?? defaultPaging.pageNumber
        const pageSize =
            Numbers.Optional.toNumber(searchParams.get(Url.Params.build(namespace, 'pageSize'))) ??
            defaultPaging.pageSize
        return {
            filters: readFilterValues(searchParams, filterDefs, namespace),
            sorting: {
                column: sortBy ?? defaultSort.column,
                direction: (dir as TableSortingState['direction']) ?? defaultSort.direction,
            },
            pagination: {
                pageNumber: page,
                pageSize,
            },
        }
    }, [enabled, searchParams, filterDefs, namespace, defaultSort, defaultPaging])

    const persist = useCallback(
        (next: TableState<TFilters>, replace = true) => {
            if (!setSearchParams) return
            // Start from the current params (unrelated URL state survives) and fold in this
            // table's values, omitting anything equal to its default so the URL stays minimal.
            let params = writeFilterValues(
                new URLSearchParams(searchParams ?? undefined),
                next.filters,
                filterDefs,
                namespace,
            )
            const sortByKey = Url.Params.build(namespace, 'sortBy')
            if (next.sorting.column && next.sorting.column !== defaultSort.column) {
                params = new URLSearchParams(params)
                params.set(sortByKey, next.sorting.column)
            } else {
                params = new URLSearchParams(params)
                params.delete(sortByKey)
            }
            params = Url.Params.setIfDifferent(
                params,
                namespace,
                'dir',
                next.sorting.direction,
                defaultSort.direction,
            )
            params = Url.Params.setIfDifferent(
                params,
                namespace,
                'pageNumber',
                String(next.pagination.pageNumber),
                String(defaultPaging.pageNumber),
            )
            params = Url.Params.setIfDifferent(
                params,
                namespace,
                'pageSize',
                String(next.pagination.pageSize),
                String(defaultPaging.pageSize),
            )
            setSearchParams(params, { replace })
        },
        [setSearchParams, searchParams, filterDefs, namespace, defaultSort, defaultPaging],
    )

    return { enabled, state, persist }
}

export const TableUrlPersistenceHooks = { useUrlState }
