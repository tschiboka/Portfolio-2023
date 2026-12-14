import { MockBuilder } from '@common-mocks/MockBuilder'
import { TestMocks } from '@common-mocks'
import { DateTime } from '@common-utils'
import type { IUser } from '../App/Users'
import type { SettingsInput } from '../App/Settings'

/** A complete settings document, every field inside the schema's bands. */
const settings = MockBuilder<SettingsInput>({
    maxUsers: 2,
    enableMaintenanceMode: false,
    enableUserRegistration: true,
    enabledFeatures: ['first-feature', 'second-feature'],
    registrationTokensExpireInMs: DateTime.Units.Ms.fromHour(1),
    sessionTokensExpireInMs: DateTime.Units.Ms.fromHour(1),
    sessionHeartbeatInMs: DateTime.Units.Ms.fromHour(1),
})

/** An active, verified user, ready to be saved as it stands. */
const user = MockBuilder<Partial<IUser>>({
    fullName: TestMocks.userFullName,
    userName: TestMocks.userName,
    email: TestMocks.userEmail,
    password: 'stored-password-hash',
    active: true,
    verified: true,
})

export const ServerMocks = { settings, user }
