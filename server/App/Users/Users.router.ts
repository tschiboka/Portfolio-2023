import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { UsersService } from './Users.service'
import { UsersAuth } from './Users.auth'
import { AuthMiddleware } from '../Auth'
import type {
    GetSessionRequest,
    GetSessionResponse,
    GetUserRequest,
    GetUserResponse,
    GetUsersRequest,
    GetUsersResponse,
    PostConfirmRequest,
    PostConfirmResponse,
    PostLoginRequest,
    PostLoginResponse,
    PostUserRequest,
    PostUserResponse,
} from '@api/app'

export const UsersRouter = Router()
    // Every user, for the admin panel.
    .get<GetUsersRequest, GetUsersResponse>('/', AuthMiddleware.requireAdmin, async (_req, res) => {
        const users = await UsersService.list()
        Server.ApiResponder.ok(res, { users })
    })
    // The current session's user and settings.
    .get<GetSessionRequest, GetSessionResponse>(
        '/session',
        [AuthMiddleware.authenticate],
        async (req, res) => {
            const current = await UsersAuth.user.getCurrent(req)
            const data = await UsersService.session(current)
            Server.ApiResponder.ok(res, data)
        },
    )
    // One user by id.
    .get<GetUserRequest, GetUserResponse>(
        '/:id',
        [AuthMiddleware.authenticate],
        async (req, res) => {
            const user = await UsersService.get(req.params.id)
            Server.ApiResponder.ok(res, user)
        },
    )
    // Registers a user and sends the confirmation email.
    .post<PostUserRequest, PostUserResponse>('/register', async (req, res) => {
        const message = await UsersService.register(req.body)
        Server.ApiResponder.created(res, { message })
    })
    // Answers an auth token and the session data.
    .post<PostLoginRequest, PostLoginResponse>('/login', async (req, res) => {
        const data = await UsersService.login(req.body)
        Server.ApiResponder.ok(res, data)
    })
    // Confirms a registration token, creating the user.
    .post<PostConfirmRequest, PostConfirmResponse>('/confirm', async (req, res) => {
        const data = await UsersService.confirm(req.body)
        Server.ApiResponder.ok(res, data)
    })
