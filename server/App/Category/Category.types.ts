import type { ObjectId } from 'mongodb'
import type { Document } from 'mongoose'
import type { Nullable } from '@common-utils'

/** Mongoose document shape for a category. */
export type ICategory = Document & {
    name: string
    userId: ObjectId
    description: string
    icon?: string
    color?: string
    status: string
    created_at: Date
    isParent: boolean
    parentId: Nullable<ObjectId>
}

/** The category shape submitted for validation/creation. */
export type CategoryInput = {
    name: string
    description: string
    icon: string
    color?: string
    status?: string
    parentId?: string
}
