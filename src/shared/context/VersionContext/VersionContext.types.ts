import type { ReactNode } from 'react'
import type { GetVersionResponse, Nullable, VoidFunction } from '@common-utils'

export type VersionContextValues = {
    isStale: boolean
    build: Nullable<GetVersionResponse>
    checkedAt: Nullable<string>
    refresh: VoidFunction
}

export type VersionProviderProps = {
    children: ReactNode
}
