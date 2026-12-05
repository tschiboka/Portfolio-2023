import type { Optional } from '../Generics'

/**
 * Parses JSON without throwing: text that will not parse comes back as absent. The shape is the
 * caller's to trust, this says nothing about it.
 */
export const tryParse = <T>(raw: Optional<string>): Optional<T> => {
    if (!raw) return undefined

    try {
        return JSON.parse(raw) as T
    } catch {
        return undefined
    }
}
