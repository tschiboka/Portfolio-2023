import { DateTime } from '@common-utils'
import { MockBuilder } from './MockBuilder'
import type { Settings } from '@common-types'

export const SettingsMocks = MockBuilder<Settings>({
    maxUsers: 10,
    enableMaintenanceMode: false,
    enableUserRegistration: true,
    enableAutomaticLogoff: false,
    enabledFeatures: [],
    registrationTokensExpireInMs: DateTime.Units.Ms.fromDay(),
    sessionTokensExpireInMs: DateTime.Units.Ms.fromDay(),
})
