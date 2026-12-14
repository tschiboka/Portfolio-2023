/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import type { ReactNode } from 'react'
import type { CellMeta, CellValue } from '@common-ux'
import type { GetCategoryResponse } from '@common-types'

/**
 * The name of the category a row sits under.
 *
 * @param cell - the parent's id, as the row carries it.
 * @param meta - the rows the name is looked up in.
 * @returns the parent's name, where it has one.
 */
const getParentCategory = (
    cell: CellValue<GetCategoryResponse>,
    { data }: CellMeta<GetCategoryResponse>,
): ReactNode => data.find((category) => category._id === cell)?.name

export const CategoriesUtils = { getParentCategory }
