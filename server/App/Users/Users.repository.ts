import { Server } from '@common-utils'
import { UsersModel } from './Users.model'
import type { IUser } from './Users.types'

/** Data-access layer for users - generic CRUD over the user model. */
export const UsersRepository = Server.Repository.define<typeof UsersModel, IUser>(UsersModel)
