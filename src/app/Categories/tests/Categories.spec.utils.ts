import { waitFor } from '@testing-library/react'
import { Test } from '@shared-components/Screen/tests'
import { ClientMessage } from '@common-utils'
import { CategoriesMockHandlers } from './Categories.mockHandlers'
import { AppRoutes } from '../../../app'
import type { CategoryResource } from '@api/app'
import type { Buildable } from '@common-ux/Test/Server'
import type { CategoriesForm } from './Categories.spec.types'

export const CategoriesTestUtils = {
    labels: {
        form: 'Category form',
        heading: 'Categories',
        fields: {
            name: 'Name',
            description: 'Description',
            icon: 'Icon',
            color: 'Colour',
            parent: 'Parent',
            hasParent: 'Has Parent',
        },
        buttons: {
            reset: /Reset/,
            submit: /Submit/,
        },
        table: {
            title: 'See the list of categories',
            ariaLabel: 'Categories table',
        },
        messages: {
            success: ClientMessage.Success.Created('category'),
            postError: "Couldn't post category",
            fetchError: "Couldn't fetch categories",
        },
    },
    /** Builds a category API payload, overriding whatever a case needs. */
    categoryStub: (overrides: Partial<CategoryResource> = {}): CategoryResource => ({
        _id: 'cat-1',
        name: 'Work',
        userId: 'user-1',
        description: 'Professional work activities',
        icon: 'circle',
        // eslint-disable-next-line standards/no-raw-color -- the API field is `color`, and its values are database names
        color: 'blue',
        status: 'active',
        created_at: '2026-01-01T00:00:00.000Z',
        ...overrides,
    }),
    /** Renders the Categories screen behind the given handlers and returns the bound form. */
    customRender: async (
        handlers: Buildable[] = CategoriesMockHandlers.Defaults,
    ): Promise<{ form: CategoriesForm }> => {
        Test.Screen.Do.render({
            path: AppRoutes.Categories,
            handlers,
            session: { session: { token: 'mock-jwt-token' } },
        })

        await waitFor(() => expect(Test.LoadingIndicator.Has.isLoading()).toBe(false))

        return { form: Test.Form('Category form') }
    },
    /** Fills every required field so the form passes validation before submit. */
    fillValidCategory: async (form: CategoriesForm) => {
        const { fields } = CategoriesTestUtils.labels
        await form.Input(fields.name).Do.type('Sub')
        await form.Input(fields.description).Do.type('A sub category')
        await form.Search(fields.icon).Do.selectOption('cir', 'circle')
        await form.Search(fields.color).Do.selectOption('blu', 'blue')
    },
}
