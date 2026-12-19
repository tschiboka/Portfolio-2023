import type { ReactNode } from 'react'

export type Row = { name: string; value: string; status: string; note: string }

export type FullRow = {
    id: string
    name: string
    email: string
    role: string
    status: string
    note: string
}

export type RichDetails = { note: string; tags: string[] }

export type ElementRow = { name: string; badge: ReactNode }

export type RichRow = {
    id: string
    name: string
    score: number
    details: RichDetails
    tags: string[]
    mixed?: unknown[]
    active?: boolean
    seen?: Date
}
