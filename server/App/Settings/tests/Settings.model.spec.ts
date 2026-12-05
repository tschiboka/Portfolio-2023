import { describe, expect, it } from 'vitest'
import { SettingsModel } from '../Settings.model'
import { SettingsConstants } from '../Settings.constants'

describe('defaults', () =>
    it('should supply a value for every path on an empty document', () => {
        const settings = new SettingsModel()
        const { maxUsers, registrationTokensExpireInMs, sessionTokensExpireInMs } =
            SettingsConstants.fieldLimits

        expect(settings.maxUsers).toBe(maxUsers.min)
        expect(settings.enableMaintenanceMode).toBe(false)
        expect(settings.enableUserRegistration).toBe(false)
        expect(settings.enableAutomaticLogoff).toBe(false)
        expect(settings.enabledFeatures).toHaveLength(0)
        expect(settings.registrationTokensExpireInMs).toBe(registrationTokensExpireInMs.min)
        expect(settings.sessionTokensExpireInMs).toBe(sessionTokensExpireInMs.min)
    }))
