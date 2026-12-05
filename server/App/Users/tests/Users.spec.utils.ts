import { DateTime } from '@common-utils'
import { UsersAuth } from '../Users.auth'
import { TokenModel } from '../../Token'
import { ServerMocks } from '../../../tests/Server.mocks'
import type { RegistrationPayload } from '..'

/**
 * A confirmation token minted exactly as `register` mints one — same payload builder, same expiry
 * from the settings — and stored, so `confirm` has a document to claim.
 */
const storedToken = async (payload: RegistrationPayload) => {
    const { registrationTokensExpireInMs } = ServerMocks.settings.build()
    const token = UsersAuth.token.generate(
        UsersAuth.token.buildRegistration(payload, registrationTokensExpireInMs),
    )
    await new TokenModel({ token }).save()

    return token
}

/** A token stored with an expiry already behind it, which `confirm` must refuse. */
const expiredToken = async (payload: RegistrationPayload) => {
    const expires =
        DateTime.Units.Ms.toSec(Date.now()) - DateTime.Units.Ms.toSec(DateTime.Units.Ms.fromHour(1))
    const token = UsersAuth.token.generate({ ...payload, expires })
    await new TokenModel({ token }).save()

    return token
}

export const UsersTestUtils = { storedToken, expiredToken }
