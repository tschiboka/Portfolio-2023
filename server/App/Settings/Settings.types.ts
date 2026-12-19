import type { Document } from 'mongoose'

/** Mongoose document shape for application settings. */
export type ISetting = Document & {
    /** Marks the one document this collection may hold; never selected, so it never leaves the server. */
    singleton?: string
    maxUsers: number
    enableMaintenanceMode: boolean
    enableUserRegistration: boolean
    enabledFeatures: string[]
    registrationTokensExpireInMs: number
    sessionTokensExpireInMs: number
    sessionHeartbeatInMs: number
}

/** The settings shape submitted for validation. */
export type SettingsInput = {
    maxUsers?: number
    enableMaintenanceMode?: boolean
    enableUserRegistration?: boolean
    enabledFeatures?: string[]
    registrationTokensExpireInMs?: number
    sessionTokensExpireInMs?: number
    sessionHeartbeatInMs?: number
}
