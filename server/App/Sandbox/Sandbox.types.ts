import type { GetSandboxResponse, TypedRequest, TypedResponse } from '@common-types'

export type GetSandboxReq = TypedRequest<{ params: { case: string } }>
export type GetSandboxRes = TypedResponse<GetSandboxResponse>
