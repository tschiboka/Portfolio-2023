import { describe, expect, it } from 'vitest'
import { SettingsDefaults } from '../Settings.defaults'
import { SettingsModel } from '../Settings.model'

describe('defaults', () =>
    it('should supply a value for every path on an empty document', () => {
        const settings = new SettingsModel()

        expect(settings.maxUsers).toBe(SettingsDefaults.maxUsers)
        expect(settings.enableMaintenanceMode).toBe(SettingsDefaults.enableMaintenanceMode)
        expect(settings.enableUserRegistration).toBe(SettingsDefaults.enableUserRegistration)
        expect(settings.enabledFeatures).toEqual(SettingsDefaults.enabledFeatures)
        expect(settings.registrationTokensExpireInMs).toBe(
            SettingsDefaults.registrationTokensExpireInMs,
        )
        expect(settings.sessionTokensExpireInMs).toBe(SettingsDefaults.sessionTokensExpireInMs)
        expect(settings.sessionHeartbeatInMs).toBe(SettingsDefaults.sessionHeartbeatInMs)
    }))
