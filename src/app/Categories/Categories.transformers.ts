import { CategoryResource } from '@api/app'
import { SearchInputOption } from '@common-ux'
import { Icons } from './components'

/**
 * The form as it is filled in, and the payload the API takes.
 */
export const CategoriesTransformers = {
    fromApi: (categories: CategoryResource[]): SearchInputOption[] =>
        categories.map((c) => ({
            label: c.name,
            value: c._id,
            icon: Icons[c.icon],
            iconColor: c.color,
        })),
}
