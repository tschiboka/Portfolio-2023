import { describe, expect, it } from 'vitest'
import { TestMocks } from '@common-mocks'
import { UsersMocks } from './Users.mocks'
import { UsersModel } from '../Users.model'

describe('normalisation', () =>
    it('should lowercase the address and trim the names', () => {
        const user = new UsersModel(UsersMocks.unnormalised.build())

        expect(user.fullName).toBe(TestMocks.userFullName)
        expect(user.userName).toBe(TestMocks.userName)
        expect(user.email).toBe(TestMocks.userEmail)
    }))

describe('defaults', () =>
    it('should start unverified, inactive and without capabilities', () => {
        const user = new UsersModel(UsersMocks.registration.build())

        expect(user.verified).toBe(false)
        expect(user.active).toBe(false)
        expect(user.isAdmin).toBe(false)
        expect(user.capabilities).toHaveLength(0)
    }))
