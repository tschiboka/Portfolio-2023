import { describe, expect, it } from 'vitest'
import { TestMocks } from '@common-mocks'
import { UsersTransformers } from '../Users.transformers'
import { TokenModel } from '../../Token'

describe('UsersTransformers.toTokenResource', () =>
    it('should map a stored token to its resource with the date as an ISO string', () => {
        const created = new Date('2026-12-19T01:00:00.000Z')
        const doc = new TokenModel({ token: TestMocks.token, created })
        const resource = UsersTransformers.toTokenResource(doc)

        expect(resource.token).toBe(TestMocks.token)
        expect(resource.created).toBe(created.toISOString())
    }))
