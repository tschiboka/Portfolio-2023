import { Objects } from '@common-utils'
import type { Dictionary } from '@common-utils'
import type { TableState } from '../Table.hooks.types'

/**
 * Whether two table states would send the same request. Filter values are primitives, so a shallow
 * compare plus the sorting and paging fields is enough — used to tell a URL-derived state from the
 * state this table last persisted, and so to recognise its own echo.
 *
 * @template TFilters - the filter shape the table declares.
 * @param a - the state as it stands.
 * @param b - the state it is compared with.
 * @returns whether nothing that matters has changed.
 */
const compareStates = <TFilters extends Dictionary>(
    a: TableState<TFilters>,
    b: TableState<TFilters>,
): boolean =>
    Objects.isShallowEqual(a.pagination, b.pagination) &&
    Objects.isShallowEqual(a.sorting, b.sorting) &&
    Objects.isShallowEqual(a.filters, b.filters)

export const TableUrlPersistenceUtils = { compareStates }
