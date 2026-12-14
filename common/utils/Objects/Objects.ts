import { fromEntries } from './fromEntries'
import { pick } from './pick'
import { isShallowEqual } from './shallowEqual'
import { tryParse } from './tryParse'

/**
 * The object helpers: building from entries, picking keys, comparing shallowly, and parsing text.
 *
 * @example
 * Objects.pick(user, ['id', 'name'])
 */
export const Objects = {
    fromEntries,
    pick,
    isShallowEqual,
    tryParse,
}
