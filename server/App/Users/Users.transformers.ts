import { DateTime } from '@common-utils'
import type { TokenResource } from '@api/app'
import type { IToken } from '../Token'

/** Maps stored documents onto the wire shapes the API declares. */
export const UsersTransformers = {
    /**
     * Maps a stored verification token to the API resource, whose dates are ISO strings.
     *
     * @param doc - the stored token document.
     */
    toTokenResource: (doc: IToken): TokenResource => ({
        token: doc.token,
        created: DateTime.Format.toIso(doc.created),
    }),
}
