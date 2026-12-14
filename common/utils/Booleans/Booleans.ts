/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { toBoolean } from './optional/ToBoolean'
import { toString } from './optional/ToString'

/**
 * Reading a value as a boolean, wherever it may be absent.
 *
 * @example
 * Booleans.Optional.toBoolean('true') // true
 */
export const Booleans = {
    Optional: {
        toString,
        toBoolean,
    },
}
