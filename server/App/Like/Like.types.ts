import type { Document } from 'mongoose'

/** Mongoose document shape for a like. */
export type ILike = Document & {
    path: string
    likeDate: Date
}

/** The like shape submitted for validation/creation. */
export type LikeInput = {
    path: string
}
