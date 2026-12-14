import { describe, it } from 'vitest'
import { SettingsMocks } from './Settings.mocks'
import { SettingsSchema } from '../Settings.schema'
import { ServerTest } from '../../../tests/ServerTest'

describe('validate', () => {
    it('should accept settings inside every band', () =>
        ServerTest.Expect.valid(SettingsSchema.validate(SettingsMocks.valid.build())))

    it.each(Object.entries(SettingsMocks.heartbeatEdges))(
        'should accept a heartbeat exactly %s',
        (_, heartbeat) =>
            ServerTest.Expect.valid(
                SettingsSchema.validate(
                    SettingsMocks.valid.setValue('sessionHeartbeatInMs', heartbeat).build(),
                ),
            ),
    )

    it.each(Object.entries(SettingsMocks.outsideBands))('should reject %s', (_, payload) =>
        ServerTest.Expect.invalid(SettingsSchema.validate(payload)),
    )
})
