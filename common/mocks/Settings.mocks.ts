import { DateTime } from '@common-utils'
import { MockBuilder } from './MockBuilder'
import type { SettingsResource } from '@api/app'

export const SettingsMocks = MockBuilder<SettingsResource>({
    maxUsers: 10,
    enableMaintenanceMode: false,
    enableUserRegistration: true,
    enabledFeatures: [],
    registrationTokensExpireInMs: DateTime.Units.Ms.fromDay(),
    sessionTokensExpireInMs: DateTime.Units.Ms.fromDay(),
    sessionHeartbeatInMs: DateTime.Units.Ms.fromHour(1),
})
