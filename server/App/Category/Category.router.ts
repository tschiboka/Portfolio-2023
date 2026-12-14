import express from 'express'
import { Server, isTruthy } from '@common-utils'
import { CategoryService } from './Category.service'
import { UsersAuth } from '../Users'
import { AuthMiddleware } from '../Auth'
import type {
    GetCategoriesReq,
    GetCategoriesRes,
    PostCategoryReq,
    PostCategoryRes,
} from './Category.types'

export const CategoryRouter = express
    .Router()
    // The requesting user's categories, optionally parents only.
    .get(
        '/',
        [AuthMiddleware.authenticate],
        async (req: GetCategoriesReq, res: GetCategoriesRes) => {
            const user = await UsersAuth.user.getCurrent(req)
            const categories = await CategoryService.list(user, isTruthy(req.query.isParent))
            Server.ApiResponder.ok(res, { data: categories })
        },
    )
    // Creates a category for the requesting user.
    .post(
        '/',
        [AuthMiddleware.authenticate],
        async (req: PostCategoryReq, res: PostCategoryRes) => {
            const user = await UsersAuth.user.getCurrent(req)
            await CategoryService.create(user, req.body)
            Server.ApiResponder.created(res)
        },
    )
