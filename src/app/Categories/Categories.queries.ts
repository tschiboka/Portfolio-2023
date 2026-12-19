import { useMutation, useQuery } from '@tanstack/react-query'
import { Query } from '@common-utils'
import { Session } from '@shared-context'
import type { AxiosError } from 'axios'
import type { ErrorResponse, GetCategoriesResponse, PostCategoryPayload } from '@api/app'
import type { VoidFunction } from '@common-utils'

/**
 * The category tree, with every category it holds.
 *
 * @returns the query that fetches it.
 */
const useGet = () => {
    const token = Session.useContext().session?.token
    const request = Query.FeatureQuery().path('Categories').token(token).build()

    return useQuery<GetCategoriesResponse, AxiosError<ErrorResponse>>(
        request.Get(Query.QueryKey.Categories.build()),
    )
}

type UsePostProps = { onSuccess: VoidFunction }

/**
 * Adds a category to the tree.
 *
 * @param props - the callback a created category reports through.
 * @returns the mutation that posts it.
 */
const usePost = ({ onSuccess }: UsePostProps) => {
    const token = Session.useContext().session?.token
    const request = Query.FeatureQuery().path('Categories').token(token).skipToast().build()

    return useMutation<void, AxiosError<ErrorResponse>, PostCategoryPayload>({
        mutationKey: Query.QueryKey.Categories.build(),
        ...request.Post({ onSuccess }),
    })
}

export const CategoriesQueries = {
    useGet,
    usePost,
}
