import { Router } from '@common-utils/Server/Router'
import { Server, isTruthy } from '@common-utils'
import { CategoryService } from './Category.service'
import { UsersAuth } from '../Users'
import { AuthMiddleware } from '../Auth'
import type {
    GetCategoriesRequest,
    GetCategoriesResponse,
    PostCategoryRequest,
    PostCategoryResponse,
} from '@api/app'

export const CategoryRouter = Router()
    // The requesting user's categories, optionally parents only.
    .get<GetCategoriesRequest, GetCategoriesResponse>(
        '/',
        [AuthMiddleware.authenticate],
        async (req, res) => {
            const user = await UsersAuth.user.getCurrent(req)
            const categories = await CategoryService.list(user, isTruthy(req.query?.isParent))
            Server.ApiResponder.ok(res, { data: categories })
        },
    )
    // Creates a category for the requesting user.
    .post<PostCategoryRequest, PostCategoryResponse>(
        '/',
        [AuthMiddleware.authenticate],
        async (req, res) => {
            const user = await UsersAuth.user.getCurrent(req)
            await CategoryService.create(user, req.body)
            Server.ApiResponder.created(res)
        },
    )
