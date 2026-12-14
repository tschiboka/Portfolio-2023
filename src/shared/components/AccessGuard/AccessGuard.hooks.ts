import { isArray } from '@common-utils'
import { Session } from '@shared-context'
import { AccessMap } from './AccessGuard.types'

/**
 * Reads the session into the capabilities and features a guard checks against.
 *
 * @returns the capability list, and the feature flags the session enables.
 */
const useAccess = (): AccessMap => {
    const { session } = Session.useContext()
    const { user, settings } = session || {}

    return {
        capabilities: [...(user?.isAdmin ? ['admin' as const] : [])],
        features: {
            xmas2025:
                isArray(settings?.enabledFeatures) && settings.enabledFeatures.includes('xmas2025'),
        },
    }
}

export const AccessGuardHooks = {
    useAccess,
}
