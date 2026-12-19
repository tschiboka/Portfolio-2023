import { Server, ApiMessage, DateTime, hasLength, isEmpty, isValidObjectId } from '@common-utils'
import { UsersRepository } from './Users.repository'
import { UsersSchema } from './Users.schema'
import { UsersAuth } from './Users.auth'
import { UsersTransformers } from './Users.transformers'
import { UsersUtils } from './Users.utils'
import { SettingsService } from '../Settings'
import { TokenModel } from '../Token'
import type {
    GetSessionResponse,
    PostConfirmPayload,
    PostConfirmResponse,
    PostLoginPayload,
    PostLoginResponse,
    PostUserPayload,
    UserResource,
} from '@api/app'
import type { CurrentUser } from '@common-utils/Server/Permissions'
import type { Dictionary } from '@common-utils'
import type { IUser } from './Users.types'

/** Business logic for users & auth - persistence via the repository, validation via the schema. */
export const UsersService = {
    /** Mongoose types `toObject()` as `any`; this is the one place that boundary is closed. */
    toUser: (doc: IUser): UserResource => doc.toObject() as UserResource,
    /** Lists all users (admin-facing). */
    list: async (): Promise<UserResource[]> => {
        const users = await UsersRepository.find()
        if (isEmpty(users)) throw Server.ApiResponder.notFound('users')

        return users.map(UsersService.toUser)
    },
    /** Returns a single user by id. */
    get: async (id: string): Promise<UserResource> => {
        if (!isValidObjectId(id)) throw Server.ApiResponder.invalidId('user')
        const user = await UsersRepository.findById(id)

        if (!user) throw Server.ApiResponder.notFound('user')
        return UsersService.toUser(user)
    },
    /** Registers a new user, sending a confirmation email. */
    register: async (input: PostUserPayload): Promise<string> => {
        const { fullName, userName, email, password: plainPassword } = input
        const { error } = UsersSchema.validateUser(input)
        if (error) throw Server.ApiResponder.badRequest(error)

        const password = await UsersAuth.password.hash(plainPassword)

        const duplicateUserName = await UsersRepository.find({ userName: input.userName })
        if (hasLength(duplicateUserName))
            throw Server.ApiResponder.conflict(ApiMessage.exists('user name'))

        const duplicateEmail = await UsersRepository.find({ email: input.email })
        if (hasLength(duplicateEmail))
            throw Server.ApiResponder.conflict(ApiMessage.exists('email'))

        const setting = await SettingsService.get()
        const { registrationTokensExpireInMs: expires, maxUsers } = setting
        const users = await UsersRepository.find()
        if (users.length >= maxUsers) throw Server.ApiResponder.forbidden()

        const userToken = UsersAuth.token.buildRegistration(
            {
                fullName,
                userName,
                email,
                password,
                isAdmin: false,
                active: false,
                verified: false,
            },
            expires,
        )
        const tokenString = UsersAuth.token.generate(userToken, expires)
        await new TokenModel({ token: tokenString }).save()

        await UsersUtils.sendConfirmationEmail(input.email, tokenString)
        return ApiMessage.sent('confirmation email')
    },
    /** Confirms a registration token and creates the user. */
    confirm: async (input: PostConfirmPayload): Promise<PostConfirmResponse> => {
        const { error } = UsersSchema.validateToken({ token: input.token })
        if (error) throw Server.ApiResponder.badRequest(error)

        const token = await TokenModel.findOneAndDelete({ token: input.token })
        if (!token) throw Server.ApiResponder.notFound('verification token')

        const decoded = UsersAuth.token.verify(token.token) as Dictionary
        if ((decoded.expires as number) < DateTime.Units.Ms.toSec(Date.now()))
            throw Server.ApiResponder.badRequest(ApiMessage.expired('token'))

        const { _, __, ...userFields } = decoded
        const activeUser: Dictionary = { ...userFields, verified: true, active: true }

        const userNameExists = await UsersRepository.find({
            userName: activeUser.userName as string,
        })
        if (hasLength(userNameExists)) throw Server.ApiResponder.conflict(ApiMessage.exists('user'))
        const emailExists = await UsersRepository.find({ email: activeUser.email as string })
        if (hasLength(emailExists)) throw Server.ApiResponder.conflict(ApiMessage.exists('user'))

        const user = UsersRepository.create(activeUser)
        await UsersRepository.save(user)
        return { token: UsersTransformers.toTokenResource(token) }
    },
    /** Logs a user in, returning an auth token, the user and current settings. */
    login: async (input: PostLoginPayload): Promise<PostLoginResponse> => {
        const { error } = UsersSchema.validateLogin(input)
        if (error) throw Server.ApiResponder.badRequest(error)

        const user = await UsersRepository.findOne({ email: input.email })
        if (!user) throw Server.ApiResponder.badRequest(ApiMessage.invalidCredentials())

        const auth = await UsersAuth.password.verify(input.password, user.password)
        if (!auth) throw Server.ApiResponder.badRequest(ApiMessage.invalidCredentials())

        const settings = await SettingsService.get()
        const { _id, isAdmin } = user
        const token = UsersAuth.token.generate(
            { id: String(_id), isAdmin },
            settings.sessionTokensExpireInMs,
        )

        return {
            token,
            user: { ...UsersService.toUser(user), id: String(_id) },
            settings,
        }
    },
    /** Returns the current session's user and settings. */
    session: async (user: CurrentUser): Promise<GetSessionResponse> => {
        const found = await UsersRepository.findById(String(user._id))
        if (!found) throw Server.ApiResponder.notFound('user')

        const settings = await SettingsService.get()
        return { user: { ...UsersService.toUser(found), id: String(found._id) }, settings }
    },
}
