import { Permissions } from '..'
import { ApiError } from '../../ApiError'
import { isInstanceOf } from '../../../Predicate'
import type { CurrentUser } from '../Permissions.types'
import type { OwnedResource } from '..'
import type { Nullable, VoidFunction } from '../../../Generics'

const { requireAdminManaged, requireOwned } = Permissions

/** The source an admin manages, which is what the admin guard reads the resource against. */
const adminSource = 'canonical'

/** A user to check against, an ordinary one unless the patch says otherwise. */
const buildUser = (patch: Partial<CurrentUser> = {}): CurrentUser => ({
    _id: 'user-1',
    isAdmin: false,
    ...patch,
})

/** A resource to check, owned by the ordinary user unless the patch says otherwise. */
const buildResource = (patch: Partial<OwnedResource> = {}): OwnedResource => ({
    source: 'user',
    ownerId: { toString: () => 'user-1' },
    ...patch,
})

/** The refusal a guard threw, or `null` where it let the caller through. */
const getRefusalOf = (run: VoidFunction): Nullable<ApiError> => {
    try {
        run()
    } catch (error) {
        return isInstanceOf(error, ApiError) ? error : null
    }

    return null
}

export const PermissionsTestUtils = {
    requireAdminManaged,
    requireOwned,
    adminSource,
    buildUser,
    buildResource,
    getRefusalOf,
}
