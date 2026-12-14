/* eslint-disable standards/role-export-name -- the module is named for the verb it exports */
import type { Optional } from '../../Generics'

/**
 * Coerces a boolean to its URL-string form, or undefined when false.
 *
 * @param value - the boolean to write.
 * @returns its string form, and nothing when it is false.
 */
export const toString = (value: boolean): Optional<string> => (value ? 'true' : undefined)
