import { describe, expect, it } from 'vitest'
import { Server, ApiMessage } from '@common-utils'
import { AuthUtils } from '../Auth.utils'

describe('AuthUtils', () =>
    describe('buildInvalidTokenRefusal', () => {
        it('should build an unauthorized error for a token it cannot read', () => {
            const refusal = AuthUtils.buildInvalidTokenRefusal()

            expect(refusal).toBeInstanceOf(Server.ApiError)
            expect(refusal.status).toBe(Server.HttpStatus.UNAUTHORIZED)
            expect(refusal.message).toBe(ApiMessage.invalid('token'))
        })

        it('should carry the title, detail and reason the client reads', () =>
            expect(AuthUtils.buildInvalidTokenRefusal().context).toEqual({
                title: 'That token cannot be read',
                detail: 'The session token sent could not be verified, so sign in again.',
                data: { reason: 'invalid' },
            }))
    }))
