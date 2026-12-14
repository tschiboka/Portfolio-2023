/* eslint-disable standards/role-export-name -- the module is named for the verb it exports */
import type { Nullish } from '../../Generics'

/**
 * Coerces a raw value to a boolean (`'true'` is true).
 *
 * @param raw - the string the query carried, where it carried one.
 * @returns whether it read as true.
 */
export const toBoolean = (raw: Nullish<string>): boolean => raw === 'true'
