import { createPath } from 'react-router-dom'
import { Paths, Regexp, Url, isDefined, isObject } from '@common-utils'
import { SessionConstants } from './Session.constants'
import type { Location } from 'react-router-dom'
import type { Nullable, Optional } from '@common-utils'

/**
 * True where a return path stays inside this app - one leading slash, never a protocol-relative one.
 *
 * @param value - the path the URL offered.
 * @returns whether the app may send the reader there.
 */
const isInternalPath = (value: Nullable<string>): value is string =>
    isDefined(value) && Regexp.LeadingSlash.test(value) && !value.startsWith('//')

/**
 * Where a session that has ended sends a reader: Login, carrying the page to come back to.
 *
 * @param from - the location the reader was refused at.
 * @returns the login path, carrying the return path.
 */
const buildLoginPath = (from: Location): string =>
    Url.Params.withQuery(Paths.Client.App.Login, {
        [SessionConstants.returnTo]: createPath(from),
    })

/**
 * The page a refused session came from, when the URL names one this app can serve.
 *
 * @param params - the query the login page was opened with.
 * @returns the path to return to, or nothing where the URL names none the app can serve.
 */
const readReturnTo = (params: URLSearchParams): Optional<string> => {
    const value = params.get(SessionConstants.returnTo)
    return isInternalPath(value) ? value : undefined
}

/**
 * True where the location says the session, not a password, brought the reader here.
 *
 * @param state - the history entry's state, whatever shape it was given.
 * @returns whether the session expired rather than the password being wrong.
 */
const hasExpiredReason = (state: unknown): boolean =>
    isObject(state) && state.reason === SessionConstants.reason.Expired

export const SessionUtils = { buildLoginPath, hasExpiredReason, readReturnTo }
