/* eslint-disable standards/no-raw-color -- the API field is `color`, and its values are database names */

import type { CategoryResource, PostCategoryPayload } from '@api/app'
import type { SearchInputOption } from '@common-ux'
import type { CategoryFormData } from '../Categories.types'

export const CategoriesMocks: {
    categories: CategoryResource[]
    postCategory: PostCategoryPayload
    parentOptions: SearchInputOption[]
    formData: CategoryFormData
} = {
    /** Seed categories fetched by GET /api/categories — exercises the parent + table render. */
    categories: [
        {
            _id: 'cat-work',
            name: 'Work',
            userId: 'user-1',
            description: 'Professional work activities',
            icon: 'circle',
            color: 'blue',
            status: 'active',
            created_at: '2026-01-01T00:00:00.000Z',
        },
        {
            _id: 'cat-personal',
            name: 'Personal',
            userId: 'user-1',
            description: 'Personal activities',
            icon: 'heart',
            color: 'red',
            status: 'active',
            created_at: '2026-01-01T00:00:00.000Z',
        },
    ],
    /** Payload posted by POST /api/categories on submit. */
    postCategory: {
        name: 'Sub',
        description: 'A new sub category',
        icon: 'circle',
        color: 'green',
        parentId: 'cat-work',
    },
    /** Parent choices offered by the parent search field. */
    parentOptions: [
        { label: 'Work', value: 'parent-work' },
        { label: 'Personal', value: 'parent-personal' },
    ],
    /** A filled category form, ready for the submit handler. */
    formData: {
        name: 'Sub',
        description: 'A sub category',
        hasParent: true,
        parent: 'Work',
        icon: 'circle',
        color: 'blue',
    },
}
