import { SettingsConstants } from '../Settings.constants'
import { ServerMocks } from '../../../tests/Server.mocks'

const {
    enabledFeatures,
    registrationTokensExpireInMs,
    sessionTokensExpireInMs,
    sessionHeartbeatInMs,
} = SettingsConstants.fieldLimits

/** Settings inside every band. */
const valid = ServerMocks.settings

/** A heartbeat at each limit, which the band accepts. */
const heartbeatEdges = {
    'at the floor': sessionHeartbeatInMs.min,
    'at the ceiling': sessionHeartbeatInMs.max,
}

/** One field pushed outside its band, each keyed by what is wrong with it. */
const outsideBands = {
    'a registration expiry below the floor': valid
        .setValue('registrationTokensExpireInMs', registrationTokensExpireInMs.min - 1)
        .build(),
    'a registration expiry above the ceiling': valid
        .setValue('registrationTokensExpireInMs', registrationTokensExpireInMs.max + 1)
        .build(),
    'a session expiry below the floor': valid
        .setValue('sessionTokensExpireInMs', sessionTokensExpireInMs.min - 1)
        .build(),
    'a session expiry above the ceiling': valid
        .setValue('sessionTokensExpireInMs', sessionTokensExpireInMs.max + 1)
        .build(),
    'a heartbeat below the floor': valid
        .setValue('sessionHeartbeatInMs', sessionHeartbeatInMs.min - 1)
        .build(),
    'a heartbeat above the ceiling': valid
        .setValue('sessionHeartbeatInMs', sessionHeartbeatInMs.max + 1)
        .build(),
    'a feature name below its minimum': valid
        .setValue('enabledFeatures', ['a'.repeat(enabledFeatures.min - 1)])
        .build(),
    'a feature name above its maximum': valid
        .setValue('enabledFeatures', ['a'.repeat(enabledFeatures.max + 1)])
        .build(),
    'a repeated feature name': valid
        .setValue('enabledFeatures', ['same-feature', 'same-feature'])
        .build(),
}

export const SettingsMocks = { valid, heartbeatEdges, outsideBands }
