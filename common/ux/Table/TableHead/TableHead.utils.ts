/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import type { SortDirection } from '../Table.types'

/**
 * The direction a header sorts by when it is pressed.
 *
 * @param currentColumn - the column the table is sorted by.
 * @param currentDirection - the direction it is sorted in.
 * @param targetColumn - the column that was pressed.
 * @returns descending when the same column is pressed again, ascending otherwise.
 */
const getNextSortDirection = (
    currentColumn: unknown,
    currentDirection: SortDirection,
    targetColumn: unknown,
): SortDirection => (currentColumn === targetColumn && currentDirection === 'asc' ? 'desc' : 'asc')

export const TableHeadUtils = { getNextSortDirection }
