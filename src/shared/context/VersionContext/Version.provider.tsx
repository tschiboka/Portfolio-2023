import { VersionHooks } from '@common-utils'
import { VersionContext } from './Version.context'
import type { VersionProviderProps } from './VersionContext.types'

/**
 * Publishes the build check to the app, and refreshes it the way each caller asks.
 *
 * @param props - the tree the provider wraps.
 * @returns the context provider, holding the build and the refresh.
 */
export const VersionProvider = ({ children }: VersionProviderProps) => {
    const { isStale, build, checkedAt, refresh } = VersionHooks.useVersionCheck()

    return (
        <VersionContext.Provider
            value={{ isStale, build, checkedAt, refresh: () => void refresh() }}
        >
            {children}
        </VersionContext.Provider>
    )
}
