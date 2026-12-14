import { describe, expect, it } from 'vitest'
import { Server, DateTime } from '@common-utils'
import { UsersMocks } from './Users.mocks'
import { UsersAuth } from '../Users.auth'
import { SettingsConstants } from '../../Settings'

describe('buildRegistration', () => {
    it('should refuse an undefined expiry', () =>
        expect(() =>
            UsersAuth.token.buildRegistration(UsersMocks.registrationToken.build(), undefined),
        ).toThrow(Server.ApiError))

    it('should refuse an expiry below the floor', () =>
        expect(() =>
            UsersAuth.token.buildRegistration(
                UsersMocks.registrationToken.build(),
                SettingsConstants.fieldLimits.registrationTokensExpireInMs.min - 1,
            ),
        ).toThrow(Server.ApiError))

    it('should stamp the issue time plus the expiry', () => {
        const issued = Math.floor(DateTime.Units.Ms.toSec(Date.now()))
        const ttl = SettingsConstants.fieldLimits.registrationTokensExpireInMs.min

        const built = UsersAuth.token.buildRegistration(UsersMocks.registrationToken.build(), ttl)
        const expires = built.expires as number

        expect(expires).toBeGreaterThanOrEqual(issued + DateTime.Units.Ms.toSec(ttl))
        expect(expires).toBeLessThanOrEqual(issued + DateTime.Units.Ms.toSec(ttl) + 1)
    })
})
