import { isArray } from '@common-utils'
import { Session } from '@shared-context'
import { AccessMap } from './AccessGuard.types'

const useAccess = (): AccessMap => {
    const { session } = Session.useContext()
    const { user, settings } = session || {}

    return {
        capabilities: [...(user?.isAdmin ? ['admin' as const] : [])],
        features: {
            xmas2025:
                isArray(settings?.enabledFeatures) &&
                settings.enabledFeatures.includes('xmas2025'),
        },
    }
}

export const AccessGuardHooks = {
    useAccess,
}
