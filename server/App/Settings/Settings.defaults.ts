import { SettingsConstants } from './Settings.constants'

/** What a new settings document starts as: the floor of each band, and a session good for a day. */
export const SettingsDefaults = {
    maxUsers: SettingsConstants.fieldLimits.maxUsers.min,
    enableMaintenanceMode: false,
    enableUserRegistration: false,
    enabledFeatures: [] as string[],
    registrationTokensExpireInMs: SettingsConstants.fieldLimits.registrationTokensExpireInMs.min,
    sessionTokensExpireInMs: SettingsConstants.fieldLimits.sessionTokensExpireInMs.max,
    sessionHeartbeatInMs: SettingsConstants.fieldLimits.sessionHeartbeatInMs.min,
}
