import type { Nullable } from '../../Generics'

/** The subset of an admin-or-user-owned resource a permission check relies on. */
export type OwnedResource = {
    source: string
    ownerId?: Nullable<{ toString: () => string }>
}

/** The caller a permission check is given: who they are, and whether they are an admin. */
export type CurrentUser = {
    _id: string
    isAdmin: boolean
}
