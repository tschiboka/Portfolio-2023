import { MockBuilder } from './MockBuilder'
import { TestMocks } from './TestMocks'
import type { UserResource } from '@api/app'

export const UserMocks = MockBuilder<UserResource>({
    id: TestMocks.userId,
    userName: TestMocks.userName,
    email: TestMocks.userEmail,
    fullName: TestMocks.userFullName,
    isAdmin: false,
    avatarId: undefined,
    created: undefined,
    updated: undefined,
    lastLogin: undefined,
})
