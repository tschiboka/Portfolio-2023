// @ts-nocheck — skill example, outside the tsconfig include.

import type { Document, Types } from 'mongoose'
import type { GetFeatureResponse, PostFeatureRequest } from '@api/app'
import type { Optional } from '@common-utils'
import type { TypedRequest, TypedResponse } from '@common-utils/Server/Router'

// Four roles, each with its own job. They are not interchangeable, and the
// narrowing is deliberate.

/** What the store returns — a Mongoose document, `_id` and all. */
export type IFeature = Document<Types.ObjectId> & {
    path: string
    label: string
    userId: string
    createdAt: Date
    parentId?: Optional<string>
}

/** What arrives for validation — the submitted fields only, never the document. */
export type FeatureInput = {
    path: string
    label: string
    parentId?: Optional<string>
}

/** What a route receives, and what it answers with — typed per route, in pairs. */
export type GetFeatureReq = TypedRequest<{ query: { path: string } }>
export type GetFeatureRes = TypedResponse<GetFeatureResponse>

export type PostFeatureReq = TypedRequest<{ body: PostFeatureRequest }>
export type PostFeatureRes = TypedResponse<GetFeatureResponse>
