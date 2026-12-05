import { SessionMocks, SettingsMocks, UserMocks } from '@common-mocks'

/** The two sessions Home is gated by: the `admin` capability and the `xmas2025` flag. */
export const HomeMocks = {
    adminSession: SessionMocks.modify({ user: UserMocks.modify({ isAdmin: true }).build() }),
    xmasSession: SessionMocks.modify({
        settings: SettingsMocks.modify({ enabledFeatures: ['xmas2025'] }).build(),
    }),
}
