import { TableColumns } from '@common-ux'
import { CategoriesUtils } from './Categories.utils'
import type { CategoryResource } from '@api/app'

export const CategoriesColumns: TableColumns<CategoryResource> = [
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
