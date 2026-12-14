import express from 'express'
import { Server } from '@common-utils'
import { UsersService } from './Users.service'
import { UsersAuth } from './Users.auth'
import { AuthMiddleware } from '../Auth'
import type {
    GetUserReq,
    GetUserRes,
    GetUsersReq,
    GetUsersRes,
    PostConfirmReq,
    PostConfirmRes,
    PostLoginReq,
    PostLoginRes,
    PostUserReq,
    PostUserRes,
    SessionReq,
    SessionRes,
} from './Users.types'

export const UsersRouter = express
    .Router()
    // Every user, for the admin panel.
    .get(
        '/',
        [AuthMiddleware.authenticate, AuthMiddleware.authorise],
        async (_req: GetUsersReq, res: GetUsersRes) => {
            const users = await UsersService.list()
            Server.ApiResponder.ok(res, { users })
        },
    )
    // The current session's user and settings.
    .get('/session', [AuthMiddleware.authenticate], async (req: SessionReq, res: SessionRes) => {
        const current = await UsersAuth.user.getCurrent(req)
        const data = await UsersService.session(current)
        Server.ApiResponder.ok(res, data)
    })
    // One user by id.
    .get('/:id', [AuthMiddleware.authenticate], async (req: GetUserReq, res: GetUserRes) => {
        const user = await UsersService.get(req.params.id)
        Server.ApiResponder.ok(res, user)
    })
    // Registers a user and sends the confirmation email.
    .post('/register', async (req: PostUserReq, res: PostUserRes) => {
        const message = await UsersService.register(req.body)
        Server.ApiResponder.created(res, { message })
    })
    // Answers an auth token and the session data.
    .post('/login', async (req: PostLoginReq, res: PostLoginRes) => {
        const data = await UsersService.login(req.body)
        Server.ApiResponder.ok(res, data)
    })
    // Confirms a registration token, creating the user.
    .post('/confirm', async (req: PostConfirmReq, res: PostConfirmRes) => {
        const data = await UsersService.confirm(req.body)
        Server.ApiResponder.ok(res, data)
    })
