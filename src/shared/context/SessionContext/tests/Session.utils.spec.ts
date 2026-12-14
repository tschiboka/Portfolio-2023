import { Paths } from '@common-utils'
import { SessionConstants } from '../Session.constants'
import { SessionUtils } from '../Session.utils'

describe('buildLoginPath', () => {
    it('should send a refused reader to Login', () => {
        const url = new URL(
            SessionUtils.buildLoginPath({
                pathname: Paths.Client.App.Home,
                search: '',
                hash: '',
                state: null,
                key: 'default',
            }),
            'http://app',
        )

        expect(url.pathname).toBe(Paths.Client.App.Login)
    })

    it('should carry the page the reader came from, query and all', () => {
        const url = new URL(
            SessionUtils.buildLoginPath({
                pathname: Paths.Client.App.Home,
                search: '?search=ada',
                hash: '',
                state: null,
                key: 'default',
            }),
            'http://app',
        )

        expect(url.searchParams.get(SessionConstants.returnTo)).toBe(
            `${Paths.Client.App.Home}?search=ada`,
        )
    })
})

describe('hasExpiredReason', () => {
    it('should accept the state the refusal leaves behind', () =>
        expect(SessionUtils.hasExpiredReason({ reason: SessionConstants.reason.Expired })).toBe(
            true,
        ))

    it('should refuse a history entry with no state at all', () =>
        expect(SessionUtils.hasExpiredReason(undefined)).toBe(false))

    it('should refuse a reason nobody wrote', () =>
        expect(SessionUtils.hasExpiredReason({ reason: 'logout' })).toBe(false))
})

describe('readReturnTo', () => {
    it('should return a page this app can serve', () => {
        const params = new URLSearchParams(
            `?${SessionConstants.returnTo}=${Paths.Client.Portfolio.Blog}`,
        )

        expect(SessionUtils.readReturnTo(params)).toBe(Paths.Client.Portfolio.Blog)
    })

    it('should refuse a protocol-relative path', () => {
        const params = new URLSearchParams(`?${SessionConstants.returnTo}=//elsewhere.test`)

        expect(SessionUtils.readReturnTo(params)).toBeUndefined()
    })

    it('should refuse an absolute URL', () => {
        const params = new URLSearchParams(`?${SessionConstants.returnTo}=https://elsewhere.test`)

        expect(SessionUtils.readReturnTo(params)).toBeUndefined()
    })

    it('should answer undefined when the URL names no page', () => {
        const params = new URLSearchParams('')

        expect(SessionUtils.readReturnTo(params)).toBeUndefined()
    })
})
