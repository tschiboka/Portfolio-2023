import { Storage } from '@common-utils'
import { Session } from './SessionContext.types'
import type { Nullable } from '@common-utils'

/**
 * The key the session is persisted under, beside the shape that sits in it.
 */
const APP_KEY = 'tschiboka'

/**
 * Reads the stored session back.
 *
 * @returns the stored session, or `null` where nothing is stored.
 */
const readSession = (): Nullable<Session> => {
    const storage = Storage.get<{ session?: Session }>(APP_KEY)
    return storage?.session ?? null
}

/**
 * Writes the session in beside whatever the storage already holds.
 *
 * @param session - the session to keep, or `null` to drop the one stored.
 */
const writeSession = (session: Nullable<Session>): void =>
    void Storage.update<{ session?: Session }>(APP_KEY, (prev) => ({
        ...prev,
        ...(session ? { session } : {}),
    }))

/**
 * Drops the session from the storage, leaving everything else it holds in place.
 */
const removeSession = (): void =>
    void Storage.update<{ session?: Session }>(APP_KEY, (prev) => {
        if (!prev) return {}
        const { session: _removed, ...rest } = prev
        void _removed
        return rest
    })

export class SessionStorage {
    private static instance: Nullable<SessionStorage>
    private localSession: Nullable<Session>

    private constructor() {
        this.localSession = readSession()
    }

    static getInstance(): SessionStorage {
        if (!SessionStorage.instance) SessionStorage.instance = new SessionStorage()

        return SessionStorage.instance
    }

    get(): Nullable<Session> {
        return this.localSession
    }

    set(session: Session): void {
        this.localSession = session
        writeSession(session)
    }

    drop(): void {
        this.localSession = null
        removeSession()
    }
}
