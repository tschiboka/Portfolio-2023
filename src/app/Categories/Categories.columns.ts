import { TableColumns } from '@common-ux'
import { CategoriesUtils } from './Categories.utils'
import type { GetCategoryResponse } from '@common-types'

export const CategoriesColumns: TableColumns<GetCategoryResponse> = [
    { header: 'Name', accessor: 'name' },
    {
        header: 'Parent',
        accessor: 'parentId',
        cell: CategoriesUtils.getParentCategory,
    },
    { header: 'Description', accessor: 'description', breakpoint: 'md' },
    { header: 'Icon', accessor: 'icon' },
    { header: 'Color', accessor: 'color' },
]
