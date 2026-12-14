import mongoose from 'mongoose'
import { SettingsDefaults } from './Settings.defaults'
import type { ISetting } from './Settings.types'

export const SettingsModel = mongoose.model<ISetting>(
    'Settings',
    new mongoose.Schema<ISetting>(
        {
            singleton: {
                type: String,
                default: 'settings',
                unique: true,
                immutable: true,
                select: false,
            },
            maxUsers: {
                type: Number,
                default: SettingsDefaults.maxUsers,
            },
            enableMaintenanceMode: {
                type: Boolean,
                default: SettingsDefaults.enableMaintenanceMode,
            },
            enableUserRegistration: {
                type: Boolean,
                default: SettingsDefaults.enableUserRegistration,
            },
            enabledFeatures: {
                type: [String],
                default: SettingsDefaults.enabledFeatures,
            },
            registrationTokensExpireInMs: {
                type: Number,
                default: SettingsDefaults.registrationTokensExpireInMs,
            },
            sessionTokensExpireInMs: {
                type: Number,
                default: SettingsDefaults.sessionTokensExpireInMs,
            },
            sessionHeartbeatInMs: {
                type: Number,
                default: SettingsDefaults.sessionHeartbeatInMs,
            },
        },
        { versionKey: false },
    ),
)
