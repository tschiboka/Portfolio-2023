import { ContextBuilder, Functions } from '@common-utils'
import type { VersionContextValues } from './VersionContext.types'

/**
 * The build the app is running: what it is, when it was last checked, and how to check again.
 *
 * @default no build, not stale, never checked, with a no-op refresh
 */
export const VersionContext = ContextBuilder.CreateContext<VersionContextValues>('Version', {
    isStale: false,
    build: null,
    checkedAt: null,
    refresh: Functions.noop,
})
