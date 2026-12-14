/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { Codecs } from './Codecs'
import { Params } from './Params'

/**
 * Addresses read and written: the codecs a part is escaped by, and the query a URL carries.
 *
 * @example
 * Url.Params.withQuery('/search', { term: 'gym' })
 */
export const Url = {
    Codecs,
    Params,
}
