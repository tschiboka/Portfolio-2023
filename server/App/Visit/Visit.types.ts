import type { Document } from 'mongoose'

/** Mongoose document shape for a visit. */
export type IVisit = Document & {
    path: string
    visitDate: Date
}

/** The visit shape submitted for validation/creation. */
export type VisitInput = {
    path: string
}
