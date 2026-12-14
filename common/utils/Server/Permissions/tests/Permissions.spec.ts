import { describe, it, expect } from 'vitest'
import { PermissionsTestUtils } from './Permissions.spec.utils'
import { Server } from '../..'

const { requireAdminManaged, requireOwned, adminSource, buildUser, buildResource, getRefusalOf } =
    PermissionsTestUtils

describe('Permissions.requireAdminManaged', () => {
    it('should refuse an admin-managed resource to a user who is not an admin', () =>
        expect(
            getRefusalOf(() =>
                requireAdminManaged(
                    buildResource({ source: adminSource }),
                    buildUser(),
                    adminSource,
                ),
            )?.status,
        ).toBe(Server.HttpStatus.FORBIDDEN))

    it('should allow an admin-managed resource to an admin', () =>
        expect(() =>
            requireAdminManaged(
                buildResource({ source: adminSource }),
                buildUser({ isAdmin: true }),
                adminSource,
            ),
        ).not.toThrow())

    it('should leave a user-owned resource to the ownership check', () =>
        expect(() => requireAdminManaged(buildResource(), buildUser(), adminSource)).not.toThrow())
})

describe('Permissions.requireOwned', () => {
    it('should allow the owner', () =>
        expect(() => requireOwned(buildResource(), buildUser())).not.toThrow())

    it('should refuse a user resource to another user', () =>
        expect(
            getRefusalOf(() =>
                requireOwned(buildResource({ ownerId: { toString: () => 'user-2' } }), buildUser()),
            )?.status,
        ).toBe(Server.HttpStatus.FORBIDDEN))

    it('should refuse a user resource that names no owner', () =>
        expect(
            getRefusalOf(() => requireOwned(buildResource({ ownerId: null }), buildUser()))?.status,
        ).toBe(Server.HttpStatus.FORBIDDEN))

    it('should leave an admin-managed resource to the admin check', () =>
        expect(() =>
            requireOwned(
                buildResource({ source: adminSource, ownerId: { toString: () => 'user-2' } }),
                buildUser(),
            ),
        ).not.toThrow())
})
