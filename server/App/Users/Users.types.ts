import type { ObjectId } from 'mongodb'
import type { Document } from 'mongoose'

/** Mongoose document shape for a user. `Document<ObjectId>` types `_id`, which defaults to `any`. */
export type IUser = Document<ObjectId> & {
    fullName: string
    userName: string
    email: string
    password: string
    isAdmin: boolean
    capabilities: string[]
    avatarId?: ObjectId
    verified: boolean
    active: boolean
    created: Date
    updated: Date
    lastLogin?: Date
}

/** The user shape submitted for validation/creation. */
export type UserInput = {
    fullName: string
    userName: string
    email: string
    password: string
    isAdmin?: boolean
    capabilities?: string[]
    avatarId?: string
    created?: Date
    updated?: Date
    lastLogin?: Date
}

/** The login shape submitted for validation. */
export type LoginInput = {
    email: string
    password: string
}

/** The token shape submitted for verification/confirmation. */
export type TokenInput = {
    token: string
}

/** The registration fields embedded in a confirmation token. */
export type RegistrationPayload = {
    fullName: string
    userName: string
    email: string
    password: string
    isAdmin: boolean
    active: boolean
    verified: boolean
}
