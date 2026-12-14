import type { Document } from 'mongoose'
import type {
    GetSettingsResponse,
    PostSettingsRequest,
    PostSettingsResponse,
    TypedRequest,
    TypedResponse,
} from '@common-types'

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

export type GetSettingsReq = TypedRequest
export type GetSettingsRes = TypedResponse<GetSettingsResponse>

export type PostSettingsReq = TypedRequest<{ body: PostSettingsRequest }>
export type PostSettingsRes = TypedResponse<PostSettingsResponse>
