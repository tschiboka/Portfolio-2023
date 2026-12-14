import { VersionContext } from './Version.context'

/**
 * The version context's one entry point, so a reader never reaches for the context itself.
 */
export const VersionHooks = {
    useContext: VersionContext.Use,
}
