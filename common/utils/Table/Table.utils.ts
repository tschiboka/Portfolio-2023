/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { Arrays } from '../Arrays'

/** How many pages a pager shows at once. */
const PAGE_WINDOW_SIZE = 3
/** How far either side of the current page that window reaches. */
const PAGE_WINDOW_HALF = Math.floor(PAGE_WINDOW_SIZE / 2)
/**
 * The pages a pager shows before anything has been read.
 *
 * @returns the first window's page numbers.
 */
const getFirstWindow = (): number[] => Arrays.generate(PAGE_WINDOW_SIZE, (i) => i + 1)

/**
 * Page numbers to show in the pager given the current page and total pages.
 *
 * @param pageNumber - the page being read.
 * @param totalPages - how many there are.
 * @returns the numbers the pager renders.
 */
const getPageWindow = (pageNumber: number, totalPages: number): number[] => {
    if (totalPages <= PAGE_WINDOW_SIZE) return Arrays.generate(totalPages, (i) => i + 1)
    if (pageNumber <= PAGE_WINDOW_HALF + 1) return getFirstWindow()
    if (pageNumber >= totalPages - PAGE_WINDOW_HALF)
        return Arrays.generate(PAGE_WINDOW_SIZE, (i) => totalPages - PAGE_WINDOW_SIZE + 1 + i)

    return Arrays.generate(PAGE_WINDOW_SIZE, (i) => pageNumber - PAGE_WINDOW_HALF + i)
}

/**
 * Whether the pager stands on its first page.
 *
 * @param pageNumber - the page being read.
 * @returns whether there is nothing before it.
 */
const isFirstPage = (pageNumber: number): boolean => pageNumber <= 1

/**
 * Whether the pager stands on its last page.
 *
 * @param pageNumber - the page being read.
 * @param totalPages - how many there are.
 * @returns whether there is nothing after it.
 */
const isLastPage = (pageNumber: number, totalPages: number): boolean => pageNumber >= totalPages

export const TableUtils = { getPageWindow, isFirstPage, isLastPage }
