import { isNull } from '@common-utils'
import type { Nullable } from '../Generics'

const get = <T = unknown>(key: string): Nullable<T> => {
    try {
        const raw = localStorage.getItem(key)
        if (isNull(raw)) return null
        return JSON.parse(raw) as T
    } catch (e) {
        console.error(`Storage.get("${key}") failed:`, e)
        return null
    }
}

const set = <T>(key: string, value: T): void => {
    try {
        localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
        console.error(`Storage.set("${key}") failed:`, e)
    }
}

const remove = (key: string): void => {
    try {
        localStorage.removeItem(key)
    } catch (e) {
        console.error(`Storage.remove("${key}") failed:`, e)
    }
}

const update = <T>(key: string, updater: (prev: Nullable<T>) => T): T => {
    const prev = get<T>(key)
    const next = updater(prev)
    set(key, next)
    return next
}

/**
 * Reading and writing a value under a key, guarded against an inaccessible store and malformed
 * JSON: a read that fails degrades rather than throwing.
 *
 * @example
 * Storage.set('theme', 'dark')
 */
export const Storage = { get, set, remove, update }
