import type { Document } from 'mongoose'

/** Mongoose document shape for a contact message. */
export type IMessage = Document & {
    name: string
    email: string
    phone?: string
    message: string
    date: Date
    isRead: boolean
}

/** The message shape submitted for validation/creation. */
export type MessageInput = {
    name: string
    email: string
    phone?: string
    message: string
    isRead?: boolean
    date?: Date
}
