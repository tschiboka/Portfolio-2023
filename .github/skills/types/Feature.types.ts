// @ts-nocheck — skill example, outside the tsconfig include.

// The feature's own contract. Wire shapes come from the API document and are
// never redeclared here; what is hand-written is what the document cannot hold.
import type {
    Defined,
    GetGymRoutinesRequest,
    GymRoutineResource,
    PostGymRoutinePayload,
} from '@api/projects'

// A request part OpenAPI cannot name: the shape comes from the generated
// request, only the name is ours.
export type GetGymRoutinesQuery = Defined<GetGymRoutinesRequest['query']>

// A front-end-only shape. It differs from the payload — `confirmName` exists
// only on the form — so the transformer maps one onto the other, and nothing
// else in the feature sees this type.
export type RoutineFormData = PostGymRoutinePayload & {
    confirmName: string
}

// A local helper that is neither the wire nor the form, used by the columns and
// the actions of this feature alone.
export type RoutineRow = Pick<GymRoutineResource, 'name' | 'source' | 'ownerId'>
